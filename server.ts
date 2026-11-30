import express from 'express';
import type { Request, Response } from 'express';
import http from 'http';
import crypto from 'crypto';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

function resolvePort(): number {
  const portIdx = process.argv.indexOf('--port');
  if (portIdx !== -1 && process.argv[portIdx + 1]) {
    const cliPort = Number(process.argv[portIdx + 1]);
    if (!Number.isNaN(cliPort) && cliPort > 0) return cliPort;
  }
  const portArg = process.argv.find((arg) => arg.startsWith('--port='));
  if (portArg) {
    const cliPort = Number(portArg.split('=')[1]);
    if (!Number.isNaN(cliPort) && cliPort > 0) return cliPort;
  }
  if (process.env.NGINX_PORT && process.env.PORT === process.env.NGINX_PORT) {
    return Number(process.env.DEFAULT_APP_PORT) || 3000;
  }
  return Number(process.env.PORT) || Number(process.env.DEFAULT_APP_PORT) || 3000;
}

const PORT = resolvePort();

// Middleware for body parsing with large limit for image data URLs
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Persistent Data Storage Path
const DATA_DIR = path.resolve(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

interface AdminAuthRecord {
  emails: string[];
  name: string;
  role: string;
  passwordSalt: string;
  passwordHash: string;
  sessionSecret: string;
}

function hashPassword(password: string, salt?: string): { salt: string; hash: string } {
  const actualSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, actualSalt, 64).toString('hex');
  return { salt: actualSalt, hash: derived };
}

function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHash, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function getOrCreateAdminRecord(): AdminAuthRecord {
  try {
    if (fs.existsSync(ADMIN_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(ADMIN_FILE, 'utf-8')) as AdminAuthRecord;
      if (parsed && parsed.passwordSalt && parsed.passwordHash) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error reading admin record:', err);
  }

  const initialPassword = process.env.ADMIN_PASSWORD || '32Apostle#';
  const { salt, hash } = hashPassword(initialPassword);
  const record: AdminAuthRecord = {
    emails: [
      'apostlemicheal24@gmail.com',
      'admin@ionsupacalc.com',
      'ionsupacalc@gmail.com',
      'ionsupacalc24@gmail.com',
    ],
    name: 'Iwuala Onyedikachukwu Micheal',
    role: 'superadmin',
    passwordSalt: salt,
    passwordHash: hash,
    sessionSecret: crypto.randomBytes(32).toString('hex'),
  };

  try {
    fs.writeFileSync(ADMIN_FILE, JSON.stringify(record, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error initializing admin record:', err);
  }
  return record;
}

function signAdminToken(email: string, secret: string): string {
  const payload = Buffer.from(
    JSON.stringify({ email, iat: Date.now(), exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string, secret: string): { valid: boolean; email?: string } {
  try {
    const [payload, sig] = token.split('.');
    if (!payload || !sig) return { valid: false };
    const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return { valid: false };
    }
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8'));
    if (!decoded.exp || Date.now() > decoded.exp) {
      return { valid: false };
    }
    return { valid: true, email: decoded.email };
  } catch {
    return { valid: false };
  }
}

// Read or initialize database
function getDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const content = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error('Error reading db.json:', err);
  }
  return null;
}

function saveDb(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing to db.json:', err);
    return false;
  }
}

// API Routes
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'ION SupaCalc API',
    company: 'ION SupaCalc Structures & Construction Ltd',
    timestamp: new Date().toISOString(),
  });
});

// Admin Authentication (Server-side only — password is never exposed to clients)
app.post('/api/admin/login', (req: Request, res: Response) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please enter both administrator email and password.',
    });
  }

  const admin = getOrCreateAdminRecord();
  const isEmailValid = admin.emails.includes(email);
  const isPassValid = verifyPassword(password, admin.passwordSalt, admin.passwordHash);

  if (!isEmailValid || !isPassValid) {
    return res.status(401).json({
      success: false,
      message: 'Invalid administrative email or password.',
    });
  }

  const token = signAdminToken(email, admin.sessionSecret);
  return res.json({
    success: true,
    admin: {
      email,
      name: admin.name,
      role: admin.role,
      token,
    },
  });
});

app.post('/api/admin/change-password', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  const oldPassword = typeof req.body?.oldPassword === 'string' ? req.body.oldPassword : '';
  const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

  const admin = getOrCreateAdminRecord();
  const tokenCheck = verifyAdminToken(token, admin.sessionSecret);
  if (!tokenCheck.valid) {
    return res.status(401).json({
      success: false,
      message: 'Administrator session expired. Please sign in again.',
    });
  }

  if (!oldPassword || !newPassword || newPassword.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'New password must be at least 6 characters.',
    });
  }

  if (!verifyPassword(oldPassword, admin.passwordSalt, admin.passwordHash)) {
    return res.status(401).json({
      success: false,
      message: 'Current password does not match.',
    });
  }

  const { salt, hash } = hashPassword(newPassword);
  admin.passwordSalt = salt;
  admin.passwordHash = hash;
  fs.writeFileSync(ADMIN_FILE, JSON.stringify(admin, null, 2), 'utf-8');

  return res.json({
    success: true,
    message: 'Password updated successfully.',
  });
});

// Sync data endpoint
app.get('/api/sync', (_req: Request, res: Response) => {
  const db = getDb();
  res.json({ success: true, data: db });
});

app.post('/api/sync', (req: Request, res: Response) => {
  const { data } = req.body;
  if (data) {
    saveDb(data);
    res.json({ success: true });
  } else {
    res.status(400).json({ success: false, message: 'Missing data payload' });
  }
});

// Enquiries
app.post('/api/enquiries', (req: Request, res: Response) => {
  const enquiry = req.body;
  const db = getDb() || {};
  const enquiries = db.enquiries || [];
  const newEnquiry = {
    ...enquiry,
    id: `enq-${Date.now()}`,
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  enquiries.unshift(newEnquiry);
  db.enquiries = enquiries;
  saveDb(db);
  res.status(201).json({ success: true, enquiry: newEnquiry });
});

// Dynamic robots.txt
app.get('/robots.txt', (_req: Request, res: Response) => {
  res.type('text/plain');
  res.send('User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: https://ionsupacalc.com/sitemap.xml\n');
});

// Dynamic sitemap.xml
app.get('/sitemap.xml', (_req: Request, res: Response) => {
  res.type('application/xml');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://ionsupacalc.com/</loc>
    <lastmod>2026-03-01</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://ionsupacalc.com/#about</loc>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://ionsupacalc.com/#services</loc>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://ionsupacalc.com/#expertise</loc>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://ionsupacalc.com/#projects</loc>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://ionsupacalc.com/#founder</loc>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://ionsupacalc.com/#contact</loc>
    <priority>0.8</priority>
  </url>
</urlset>`;
  res.send(xml);
});

async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';
  const httpServer = http.createServer(app);

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`ION SupaCalc Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
