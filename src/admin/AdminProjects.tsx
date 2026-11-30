import React, { useState } from 'react';
import { Project, ProjectCategory, ProjectStatus, ProjectImage } from '../types';
import { storage } from '../services/storage';
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Star,
  Search,
} from 'lucide-react';

interface AdminProjectsProps {
  projects: Project[];
  onProjectUpdated: () => void;
}

const CATEGORIES: ProjectCategory[] = [
  'Residential Buildings',
  'Commercial Buildings',
  'High-Rise Structures',
  'Roads and Highways',
  'Bridges',
  'Retaining Walls',
  'Railway Infrastructure',
  'Airport Infrastructure',
  'Seaport Infrastructure',
  'Industrial and Commercial Facilities',
  'Foundation Projects',
  'Construction and Site Supervision',
  'Structural Design and Analysis',
];

const STATUSES: ProjectStatus[] = [
  'Completed',
  'Ongoing',
  'Proposed Design',
  'Conceptual Design',
];

export const AdminProjects: React.FC<AdminProjectsProps> = ({
  projects,
  onProjectUpdated,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isEditing, setIsEditing] = useState(false);
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form input helper states
  const [scopeInput, setScopeInput] = useState('');
  const [stageInput, setStageInput] = useState('');
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newImageCaption, setNewImageCaption] = useState('');

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleStartCreate = () => {
    setEditingProject({
      title: '',
      category: 'Commercial Buildings',
      location: 'Abuja, Nigeria',
      shortDescription: '',
      detailedOverview: '',
      status: 'Ongoing',
      completionDate: '2026',
      thumbnail: '/src/assets/images/project_highrise_tower_1793804770330.jpg',
      images: [
        {
          id: `img-${Date.now()}`,
          url: '/src/assets/images/project_highrise_tower_1793804770330.jpg',
          caption: 'Primary structural elevation',
          isCover: true,
          type: 'photo',
        },
      ],
      scopeOfWork: ['Structural computational modeling', 'Reinforcement detailing'],
      engineeringApproach: 'Structural analysis carried out in compliance with British Standards and Eurocodes.',
      constructionStages: ['Excavation and foundation casting', 'Superstructure framing'],
      featured: false,
      isPublished: true,
      order: projects.length + 1,
    });
    setScopeInput('');
    setIsEditing(true);
  };

  const handleStartEdit = (project: Project) => {
    setEditingProject({ ...project });
    setScopeInput('');
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    storage.deleteProject(id);
    setDeleteConfirmId(null);
    onProjectUpdated();
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.title || !editingProject.category) return;

    const projectToSave: Project = {
      id: editingProject.id || `proj-${Date.now()}`,
      title: editingProject.title,
      category: editingProject.category as ProjectCategory,
      location: editingProject.location || 'Nigeria',
      shortDescription: editingProject.shortDescription || '',
      detailedOverview: editingProject.detailedOverview || editingProject.shortDescription || '',
      status: (editingProject.status as ProjectStatus) || 'Ongoing',
      completionDate: editingProject.completionDate || '2026',
      thumbnail: editingProject.thumbnail || '/src/assets/images/hero_construction_engineering_1793804770921.jpg',
      images: editingProject.images || [],
      scopeOfWork: editingProject.scopeOfWork || [],
      engineeringApproach: editingProject.engineeringApproach || '',
      constructionStages: editingProject.constructionStages || [],
      featured: editingProject.featured ?? false,
      isPublished: editingProject.isPublished ?? true,
      order: editingProject.order ?? 1,
      createdAt: editingProject.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    storage.saveProject(projectToSave);
    setIsEditing(false);
    setEditingProject(null);
    onProjectUpdated();
  };

  // Image Upload Handler (reads file as base64 / dataUrl so it is truly persistent and uploadable)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const dataUrl = uploadEvent.target?.result as string;
        if (!dataUrl) return;

        setEditingProject((prev) => {
          if (!prev) return prev;
          const newImages: ProjectImage[] = [
            ...(prev.images || []),
            {
              id: `img-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
              url: dataUrl,
              caption: file.name,
              isCover: (prev.images?.length || 0) === 0,
              type: 'photo',
            },
          ];
          // Also set as thumbnail if no thumbnail or first image
          const newThumbnail = prev.thumbnail || dataUrl;
          return {
            ...prev,
            thumbnail: newThumbnail,
            images: newImages,
          };
        });

        // Also register in media library
        storage.addMediaItem({
          name: file.name,
          url: dataUrl,
          category: 'projects',
          description: `Uploaded for project: ${editingProject?.title || 'New Project'}`,
          fileSize: `${Math.round(file.size / 1024)} KB`,
        });
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddScopeItem = () => {
    if (!scopeInput.trim() || !editingProject) return;
    const updatedScope = [...(editingProject.scopeOfWork || []), scopeInput.trim()];
    setEditingProject({ ...editingProject, scopeOfWork: updatedScope });
    setScopeInput('');
  };

  const handleRemoveScopeItem = (idx: number) => {
    if (!editingProject) return;
    const updated = (editingProject.scopeOfWork || []).filter((_, i) => i !== idx);
    setEditingProject({ ...editingProject, scopeOfWork: updated });
  };

  const handleAddStageItem = () => {
    if (!stageInput.trim() || !editingProject) return;
    const updatedStages = [...(editingProject.constructionStages || []), stageInput.trim()];
    setEditingProject({ ...editingProject, constructionStages: updatedStages });
    setStageInput('');
  };

  const handleRemoveStageItem = (idx: number) => {
    if (!editingProject) return;
    const updated = (editingProject.constructionStages || []).filter((_, i) => i !== idx);
    setEditingProject({ ...editingProject, constructionStages: updated });
  };

  const handleSelectMediaItem = (itemUrl: string, itemDescription: string) => {
    if (!editingProject) return;
    const alreadyExists = (editingProject.images || []).some((img) => img.url === itemUrl);
    if (alreadyExists) return;

    const newImage: ProjectImage = {
      id: `img-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      url: itemUrl,
      caption: itemDescription || 'ION SupaCalc Site Image',
      isCover: (editingProject.images?.length || 0) === 0,
      type: itemUrl.includes('.png') && itemUrl.includes('fa5c81f4') ? 'drawing' : 'photo',
    };
    const updatedImages = [...(editingProject.images || []), newImage];
    setEditingProject({
      ...editingProject,
      images: updatedImages,
      thumbnail: editingProject.thumbnail || itemUrl,
    });
  };

  const handleAddCustomImageUrl = () => {
    if (!newImageUrl.trim() || !editingProject) return;
    const updatedImages = [
      ...(editingProject.images || []),
      {
        id: `img-${Date.now()}`,
        url: newImageUrl.trim(),
        caption: newImageCaption.trim() || 'Project Visual',
        isCover: (editingProject.images?.length || 0) === 0,
        type: 'photo' as const,
      },
    ];
    setEditingProject({
      ...editingProject,
      images: updatedImages,
      thumbnail: editingProject.thumbnail || newImageUrl.trim(),
    });
    setNewImageUrl('');
    setNewImageCaption('');
  };

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Project Portfolio Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage public engineering projects, photos, drawings, scope, and publication status
          </p>
        </div>

        <button
          onClick={handleStartCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#1E40AF] hover:bg-blue-700 rounded-lg shadow-sm transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search projects by title or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full sm:w-60 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
        >
          <option value="All">All Categories ({projects.length})</option>
          {CATEGORIES.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Projects Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-mono tracking-wider text-[11px]">
                <th className="py-3 px-4">Thumbnail</th>
                <th className="py-3 px-4">Project Title</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Visibility</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProjects.map((project) => (
                <tr key={project.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4">
                    <div className="w-14 h-10 rounded bg-slate-100 overflow-hidden border border-slate-200">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            '/src/assets/images/hero_construction_engineering_1793804770921.jpg';
                        }}
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-900 max-w-xs truncate">
                    {project.title}
                    {project.featured && (
                      <span className="ml-2 inline-flex items-center text-[10px] text-amber-600 font-bold">
                        ★ Featured
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-slate-600">{project.category}</td>
                  <td className="py-3 px-4 text-slate-600">{project.location}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-800 border border-slate-200">
                      {project.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {project.isPublished ? (
                      <span className="text-emerald-600 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Published
                      </span>
                    ) : (
                      <span className="text-slate-400 font-medium">Draft</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                    <button
                      onClick={() => handleStartEdit(project)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
                      title="Update Work Images & Construction Progress"
                    >
                      <Upload className="w-3 h-3" />
                      <span>Work Images ({project.images.length})</span>
                    </button>
                    <button
                      onClick={() => handleStartEdit(project)}
                      className="p-1.5 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
                      title="Edit Full Project"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirmId(project.id)}
                      className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                      title="Delete Project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center gap-3 text-red-600">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="font-bold text-base text-slate-900">
                Confirm Project Deletion
              </h3>
            </div>
            <p className="text-xs text-slate-600">
              Are you sure you want to permanently delete this project? This will immediately remove it from the public portfolio.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Project Create / Edit Modal */}
      {isEditing && editingProject && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6 my-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">
                {editingProject.id ? 'Edit Engineering Project' : 'Upload New Engineering Project'}
              </h2>
              <button
                onClick={() => setIsEditing(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              {/* Basic Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.title || ''}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, title: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Project Category *
                  </label>
                  <select
                    value={editingProject.category || 'Commercial Buildings'}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        category: e.target.value as ProjectCategory,
                      })
                    }
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
                  >
                    {CATEGORIES.map((c, i) => (
                      <option key={i} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.location || ''}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, location: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Status *
                  </label>
                  <select
                    value={editingProject.status || 'Ongoing'}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        status: e.target.value as ProjectStatus,
                      })
                    }
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
                  >
                    {STATUSES.map((s, i) => (
                      <option key={i} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Completion / Milestone Date
                  </label>
                  <input
                    type="text"
                    value={editingProject.completionDate || ''}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        completionDate: e.target.value,
                      })
                    }
                    placeholder="e.g. 2026 or Q4 2027"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>
              </div>

              {/* Short & Detailed Descriptions */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Short Description (Card view) *
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingProject.shortDescription || ''}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      shortDescription: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Detailed Project Overview & Engineering Scope
                </label>
                <textarea
                  rows={3}
                  value={editingProject.detailedOverview || ''}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      detailedOverview: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Engineering Approach & Code Compliance
                </label>
                <textarea
                  rows={2}
                  value={editingProject.engineeringApproach || ''}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      engineeringApproach: e.target.value,
                    })
                  }
                  placeholder="Detail structural calculations, Eurocode/BS compliance, or foundation method..."
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#1E40AF]"
                />
              </div>

              {/* Scope of Work Tag Editor */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Scope of Work Checklist Items
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={scopeInput}
                    onChange={(e) => setScopeInput(e.target.value)}
                    placeholder="e.g. 3D finite element structural modeling"
                    className="flex-1 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={handleAddScopeItem}
                    className="px-3 py-2 bg-slate-800 text-white rounded-lg text-xs font-semibold"
                  >
                    Add Scope
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(editingProject.scopeOfWork || []).map((s, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-300 rounded text-xs text-slate-700"
                    >
                      <span>{s}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveScopeItem(idx)}
                        className="text-slate-400 hover:text-red-600"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Construction Stages & Work Progress Milestones */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Construction Work Progress Milestones
                  </label>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Updated as work advances on site
                  </span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={stageInput}
                    onChange={(e) => setStageInput(e.target.value)}
                    placeholder="e.g. Substructure blockwalling & hardcore backfilling (Completed)"
                    className="flex-1 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={handleAddStageItem}
                    className="px-3 py-2 bg-[#1E40AF] text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Add Stage
                  </button>
                </div>

                <div className="space-y-1.5 pt-1">
                  {(editingProject.constructionStages || []).map((stage, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between px-3 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-700"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span>{stage}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveStageItem(idx)}
                        className="text-slate-400 hover:text-red-600 font-bold px-1"
                        title="Remove stage"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image Upload & Work Progress Management */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Work Progress Photos &amp; Detailing Drawings
                    </label>
                    <p className="text-[11px] text-slate-500">
                      Attach authentic site photos, drawings, and set the primary cover thumbnail
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowMediaPicker(!showMediaPicker)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1E40AF] bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>{showMediaPicker ? 'Hide Gallery' : 'Select from Authentic Media Library'}</span>
                    </button>

                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload File(s)</span>
                      <input
                        type="file"
                        multiple
                        accept="image/png, image/jpeg, image/webp"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* Quick Media Library Picker for Authentic Assets */}
                {showMediaPicker && (
                  <div className="p-3 bg-white rounded-lg border border-blue-200 space-y-2 animate-in fade-in duration-200">
                    <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
                      <span>Click Any Authentic Photo/Drawing to Attach to this Project:</span>
                      <span className="text-slate-400 font-normal">10 assets available</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 max-h-48 overflow-y-auto p-1">
                      {storage.getMediaLibrary().map((med) => (
                        <div
                          key={med.id}
                          onClick={() => handleSelectMediaItem(med.url, med.description || med.name)}
                          className="group relative aspect-[4/3] rounded border border-slate-200 overflow-hidden cursor-pointer hover:border-blue-600 hover:ring-2 hover:ring-blue-500/20"
                          title={`Click to add: ${med.description}`}
                        >
                          <img
                            src={med.url}
                            alt={med.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-[10px] font-bold transition-opacity">
                            + Add Image
                          </div>
                          <div className="absolute bottom-0 inset-x-0 p-0.5 bg-black/60 text-white text-[9px] truncate">
                            {med.name}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Or Add Image URL */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Or enter direct image URL..."
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Caption"
                    value={newImageCaption}
                    onChange={(e) => setNewImageCaption(e.target.value)}
                    className="w-36 px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomImageUrl}
                    className="px-3 py-1.5 bg-slate-800 text-white rounded-lg text-xs"
                  >
                    Attach
                  </button>
                </div>

                {/* Preview Images List */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {(editingProject.images || []).map((img, idx) => (
                    <div
                      key={img.id || idx}
                      className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 ${
                        editingProject.thumbnail === img.url
                          ? 'border-blue-600 ring-2 ring-blue-500/30'
                          : 'border-slate-200'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.caption || `Img ${idx}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-1 bg-black/75 text-white text-[10px] truncate">
                        {img.caption || 'Project visual'}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingProject({
                            ...editingProject,
                            thumbnail: img.url,
                          })
                        }
                        className="absolute top-1 left-1 px-1.5 py-0.5 rounded text-[9px] bg-slate-900/80 text-white font-semibold hover:bg-blue-600 transition-colors"
                      >
                        {editingProject.thumbnail === img.url ? '★ Cover' : 'Set Cover'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const updated = (editingProject.images || []).filter(
                            (_, i) => i !== idx
                          );
                          setEditingProject({
                            ...editingProject,
                            images: updated,
                            thumbnail:
                              editingProject.thumbnail === img.url
                                ? updated[0]?.url || ''
                                : editingProject.thumbnail,
                          });
                        }}
                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center text-xs"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProject.isPublished ?? true}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        isPublished: e.target.checked,
                      })
                    }
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Publish Immediately on Public Website</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProject.featured ?? false}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        featured: e.target.checked,
                      })
                    }
                    className="rounded border-slate-300 text-amber-600 focus:ring-amber-500"
                  />
                  <span>Feature on Homepage Spotlight</span>
                </label>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-xs text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#1E40AF] hover:bg-blue-700 rounded-lg shadow-sm"
                >
                  Save & Publish Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
