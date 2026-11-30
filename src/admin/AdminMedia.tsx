import React, { useState } from 'react';
import { MediaItem } from '../types';
import { storage } from '../services/storage';
import {
  Upload,
  Trash2,
  Copy,
  Check,
  Eye,
  Filter,
  Image as ImageIcon,
  Pencil,
  X,
} from 'lucide-react';

interface AdminMediaProps {
  media: MediaItem[];
  onMediaUpdated: () => void;
}

export const AdminMedia: React.FC<AdminMediaProps> = ({
  media,
  onMediaUpdated,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewItem, setPreviewItem] = useState<MediaItem | null>(null);
  const [editingItem, setEditingItem] = useState<MediaItem | null>(null);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');

  const filteredMedia = media.filter((m) => {
    if (selectedCategory === 'all') return true;
    return m.category === selectedCategory;
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        if (dataUrl) {
          storage.addMediaItem({
            name: file.name,
            url: dataUrl,
            category: (selectedCategory === 'all' ? 'general' : selectedCategory) as any,
            description: `Uploaded on ${new Date().toLocaleDateString()}`,
            fileSize: `${Math.round(file.size / 1024)} KB`,
          });
          onMediaUpdated();
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDelete = (id: string) => {
    storage.deleteMediaItem(id);
    onMediaUpdated();
  };

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleStartEdit = (item: MediaItem) => {
    setEditingItem(item);
    setEditName(item.name);
    setEditDesc(item.description || '');
  };

  const handleSaveEdit = () => {
    if (!editingItem) return;
    const all = storage.getMediaLibrary();
    const idx = all.findIndex((m) => m.id === editingItem.id);
    if (idx >= 0) {
      all[idx] = {
        ...all[idx],
        name: editName.trim() || all[idx].name,
        description: editDesc.trim(),
      };
      localStorage.setItem('ionsupacalc_media_v1', JSON.stringify(all));
      onMediaUpdated();
    }
    setEditingItem(null);
  };

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Image & Media Asset Library
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Store, categorize, and manage high-resolution architectural photography and engineering blueprints
          </p>
        </div>

        <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#1E40AF] hover:bg-blue-700 rounded-lg shadow-sm transition-colors self-start sm:self-auto">
          <Upload className="w-4 h-4" />
          <span>Upload New Assets</span>
          <input
            type="file"
            multiple
            accept="image/png, image/jpeg, image/webp"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Categories Bar */}
      <div className="flex items-center gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
        {['all', 'projects', 'founder', 'drawings', 'general'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-[#1E40AF] text-white font-semibold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {cat} ({media.filter((m) => (cat === 'all' ? true : m.category === cat)).length})
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredMedia.map((item) => (
          <div
            key={item.id}
            className="group bg-white rounded-xl border border-slate-200 hover:border-blue-400 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            {/* Thumbnail */}
            <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
              <img
                src={item.url}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => setPreviewItem(item)}
                  className="p-1.5 bg-white/90 text-slate-800 rounded-full hover:bg-white"
                  title="Preview"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleCopyUrl(item.url, item.id)}
                  className="p-1.5 bg-white/90 text-slate-800 rounded-full hover:bg-white"
                  title="Copy URL"
                >
                  {copiedId === item.id ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-1.5 bg-red-600/90 text-white rounded-full hover:bg-red-600"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Info */}
            <div className="p-3">
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono mb-1">
                <span className="uppercase">{item.category}</span>
                <span>{item.fileSize || 'Image'}</span>
              </div>
              <h4 className="text-xs font-semibold text-slate-800 truncate" title={item.name}>
                {item.name}
              </h4>
              <p className="text-[11px] text-slate-500 truncate mt-0.5">
                {item.description || 'No description'}
              </p>

              <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <button
                  onClick={() => handleStartEdit(item)}
                  className="text-blue-600 hover:underline flex items-center gap-1"
                >
                  <Pencil className="w-3 h-3" />
                  <span>Edit Info</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Preview Modal */}
      {previewItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-900 truncate">
                  {previewItem.name}
                </h3>
                <span className="text-[11px] text-slate-500 uppercase font-mono">
                  {previewItem.category} · {previewItem.fileSize}
                </span>
              </div>
              <button
                onClick={() => setPreviewItem(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-[16/9] bg-slate-900">
              <img
                src={previewItem.url}
                alt={previewItem.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-4 bg-slate-50 flex items-center justify-between">
              <span className="text-xs text-slate-600">
                {previewItem.description || 'No description'}
              </span>
              <button
                onClick={() => handleCopyUrl(previewItem.url, previewItem.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1E40AF] bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100"
              >
                {copiedId === previewItem.id ? 'Copied URL!' : 'Copy Asset URL'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Item Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full space-y-4 shadow-xl border border-slate-200">
            <h3 className="text-sm font-bold text-slate-900">
              Edit Asset Metadata
            </h3>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                Asset Name
              </label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                Description / Context
              </label>
              <textarea
                rows={3}
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setEditingItem(null)}
                className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-4 py-1.5 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-blue-700 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
