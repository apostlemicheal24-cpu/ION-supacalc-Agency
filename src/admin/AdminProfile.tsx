import React, { useState } from 'react';
import { FounderProfile } from '../types';
import { storage } from '../services/storage';
import {
  Upload,
  CheckCircle2,
  Lock,
  User,
  GraduationCap,
  Save,
  KeyRound,
  AlertCircle,
} from 'lucide-react';

interface AdminProfileProps {
  founder: FounderProfile;
  onProfileUpdated: () => void;
}

export const AdminProfile: React.FC<AdminProfileProps> = ({
  founder,
  onProfileUpdated,
}) => {
  const [profile, setProfile] = useState<FounderProfile>({ ...founder });
  const [credentialInput, setCredentialInput] = useState('');
  const [interestInput, setInterestInput] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Password change state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMsg, setPasswordMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Profile photo file upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const dataUrl = uploadEvent.target?.result as string;
      if (dataUrl) {
        setProfile((prev) => ({ ...prev, photoUrl: dataUrl }));
        storage.addMediaItem({
          name: `founder_profile_${Date.now()}.jpg`,
          url: dataUrl,
          category: 'founder',
          description: `Uploaded founder profile photograph: ${profile.name}`,
          fileSize: `${Math.round(file.size / 1024)} KB`,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    storage.saveFounder(profile);
    setSavedSuccess(true);
    onProfileUpdated();
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleAddCredential = () => {
    if (!credentialInput.trim()) return;
    setProfile({
      ...profile,
      credentials: [...profile.credentials, credentialInput.trim()],
    });
    setCredentialInput('');
  };

  const handleRemoveCredential = (idx: number) => {
    setProfile({
      ...profile,
      credentials: profile.credentials.filter((_, i) => i !== idx),
    });
  };

  const handleAddInterest = () => {
    if (!interestInput.trim()) return;
    setProfile({
      ...profile,
      interests: [...profile.interests, interestInput.trim()],
    });
    setInterestInput('');
  };

  const handleRemoveInterest = (idx: number) => {
    setProfile({
      ...profile,
      interests: profile.interests.filter((_, i) => i !== idx),
    });
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMsg(null);

    if (newPassword.length < 6) {
      setPasswordMsg({
        type: 'error',
        text: 'New password must be at least 6 characters.',
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg({
        type: 'error',
        text: 'New password and confirmation do not match.',
      });
      return;
    }

    const res = await storage.updateAdminPassword(oldPassword, newPassword);
    if (res.success) {
      setPasswordMsg({ type: 'success', text: res.message });
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      setPasswordMsg({ type: 'error', text: res.message });
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Founder Profile & Account Security
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Manage Founder Iwuala Onyedikachukwu Micheal (NnejiAkolam) public bio, photograph, credentials, and admin login password
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Profile changes saved successfully! Public website has been updated in real-time.</span>
        </div>
      )}

      {/* Main Profile Form */}
      <form onSubmit={handleSaveProfile} className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-100">
          {/* Photo Preview & Upload */}
          <div className="relative w-32 h-36 rounded-xl overflow-hidden bg-slate-100 border-2 border-slate-200 shrink-0 shadow-inner group">
            <img
              src={profile.photoUrl}
              alt={profile.name}
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/assets/images/founder_micheal_new.jpg';
              }}
              className="w-full h-full object-cover object-top"
            />
            <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white cursor-pointer p-2 text-center text-[10px]">
              <Upload className="w-5 h-5 mb-1" />
              <span>Change Photo</span>
              <input
                type="file"
                accept="image/png, image/jpeg, image/webp"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
          </div>

          <div className="space-y-2 text-center sm:text-left flex-1">
            <h3 className="text-base font-bold text-slate-900">
              Founder Profile Photograph
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Upload a professional portrait of Iwuala Onyedikachukwu Micheal. Updating this photograph automatically updates the founder card on the homepage and about section.
            </p>
            <div className="pt-1">
              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1E40AF] bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload New Photo</span>
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/webp"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Identity & Title */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Full Legal Name
            </label>
            <input
              type="text"
              required
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Display Name with Native / Traditional Alias
            </label>
            <input
              type="text"
              required
              value={profile.displayName}
              onChange={(e) =>
                setProfile({ ...profile, displayName: e.target.value })
              }
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Professional Title
            </label>
            <input
              type="text"
              required
              value={profile.title}
              onChange={(e) => setProfile({ ...profile, title: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Engineering Qualifications
            </label>
            <input
              type="text"
              required
              value={profile.qualifications}
              onChange={(e) =>
                setProfile({ ...profile, qualifications: e.target.value })
              }
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
            />
          </div>
        </div>

        {/* Institution & NSE Membership */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Alma Mater Institution
            </label>
            <input
              type="text"
              value={profile.institution}
              onChange={(e) =>
                setProfile({ ...profile, institution: e.target.value })
              }
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Nigerian Society of Engineers Membership Status
            </label>
            <input
              type="text"
              value={profile.membershipStatus}
              onChange={(e) =>
                setProfile({ ...profile, membershipStatus: e.target.value })
              }
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
            />
          </div>
        </div>

        {/* Biography */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
            Founder Biography & Professional Narrative
          </label>
          <textarea
            rows={5}
            required
            value={profile.biography}
            onChange={(e) => setProfile({ ...profile, biography: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF] leading-relaxed"
          />
        </div>

        {/* Credentials Editor */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            Professional Credentials List
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={credentialInput}
              onChange={(e) => setCredentialInput(e.target.value)}
              placeholder="e.g. Graduate Member, Nigerian Society of Engineers (GMNSE)"
              className="flex-1 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
            />
            <button
              type="button"
              onClick={handleAddCredential}
              className="px-3 py-2 bg-slate-800 text-white rounded-lg text-xs font-semibold"
            >
              Add
            </button>
          </div>

          <div className="space-y-1.5">
            {profile.credentials.map((cred, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 bg-white rounded border border-slate-200 text-xs text-slate-700"
              >
                <span>{cred}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveCredential(idx)}
                  className="text-slate-400 hover:text-red-600 text-sm font-bold px-1"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#1E40AF] hover:bg-blue-700 rounded-lg shadow-sm transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Profile Changes</span>
          </button>
        </div>
      </form>

      {/* Password Change Box */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-900 font-bold text-sm">
          <Lock className="w-4 h-4 text-[#EA580C]" />
          <span>Change Administrator Password</span>
        </div>

        {passwordMsg && (
          <div
            className={`p-3 text-xs rounded-lg border ${
              passwordMsg.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-red-50 text-red-800 border-red-200'
            }`}
          >
            {passwordMsg.text}
          </div>
        )}

        <form onSubmit={handleChangePassword} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Current Password
              </label>
              <input
                type="password"
                required
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                placeholder="Current password"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                New Password
              </label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors border border-slate-300"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Update Password</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
