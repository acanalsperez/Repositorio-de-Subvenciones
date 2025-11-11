import React, { useState, useRef } from 'react';
import { SavedProject, Comment, AttachedFile } from '../types';

interface ProjectModalProps {
  project: SavedProject;
  onClose: () => void;
  onUpdate: (project: SavedProject) => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<'info' | 'comments' | 'files'>('info');
  const [newComment, setNewComment] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: crypto.randomUUID(),
      text: newComment,
      date: new Date().toLocaleString('es-ES'),
    };

    onUpdate({
      ...project,
      comments: [...project.comments, comment],
    });
    setNewComment('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const newFiles: AttachedFile[] = files.map(file => ({
        name: file.name,
        size: file.size,
        type: file.type,
      }));

      onUpdate({
        ...project,
        files: [...project.files, ...newFiles],
      });
    }
  };
  
  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4" onClick={onClose} aria-modal="true" role="dialog">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">{project.concepto}</h2>
            <p className="text-slate-500">{project.plazos}</p>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800" aria-label="Cerrar modal">&times;</button>
        </div>
        
        {/* Tabs */}
        <div className="border-b border-slate-200">
          <nav className="flex gap-4 px-6">
            <button onClick={() => setActiveTab('info')} className={`py-3 font-semibold border-b-2 ${activeTab === 'info' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>Información</button>
            <button onClick={() => setActiveTab('comments')} className={`py-3 font-semibold border-b-2 ${activeTab === 'comments' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>Comentarios ({project.comments.length})</button>
            <button onClick={() => setActiveTab('files')} className={`py-3 font-semibold border-b-2 ${activeTab === 'files' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>Archivos ({project.files.length})</button>
          </nav>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-grow">
          {activeTab === 'info' && (
            <div>
              <p className="text-slate-600 mb-6">{project.explicacion}</p>
              <h4 className="font-semibold text-slate-700 mb-2">Requisitos Clave</h4>
              <ul className="list-disc list-inside space-y-2 text-slate-600">
                {project.requisitos.map((req, index) => <li key={index}>{req}</li>)}
              </ul>
            </div>
          )}

          {activeTab === 'comments' && (
            <div>
              <form onSubmit={handleAddComment} className="mb-6">
                <textarea
                  value={newComment}
                  onChange={e => setNewComment(e.target.value)}
                  placeholder="Añade un comentario..."
                  className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  rows={3}
                ></textarea>
                <button type="submit" className="mt-2 bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">Añadir Comentario</button>
              </form>
              <div className="space-y-4">
                {project.comments.length > 0 ? [...project.comments].reverse().map(comment => (
                  <div key={comment.id} className="bg-slate-100 p-3 rounded-md">
                    <p className="text-slate-700 whitespace-pre-wrap">{comment.text}</p>
                    <p className="text-xs text-slate-500 text-right mt-1">{comment.date}</p>
                  </div>
                )) : <p className="text-slate-500">No hay comentarios todavía.</p>}
              </div>
            </div>
          )}

          {activeTab === 'files' && (
            <div>
              <button onClick={() => fileInputRef.current?.click()} className="mb-6 bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">Subir Archivos</button>
              <input type="file" ref={fileInputRef} onChange={handleFileChange} multiple className="hidden" />
              <p className="text-xs text-slate-500 mb-4 -mt-4">Nota: Los archivos no se guardan permanentemente, solo se listan en esta sesión.</p>
              <div className="space-y-3">
                 {project.files.length > 0 ? project.files.map((file, index) => (
                    <div key={index} className="bg-slate-100 p-3 rounded-md flex justify-between items-center">
                       <div>
                          <p className="font-semibold text-slate-800">{file.name}</p>
                          <p className="text-sm text-slate-500">{file.type}</p>
                       </div>
                       <p className="text-sm text-slate-600">{formatBytes(file.size)}</p>
                    </div>
                 )) : <p className="text-slate-500">No hay archivos adjuntos.</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
