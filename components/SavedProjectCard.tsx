import React from 'react';
import { SavedProject } from '../types';

interface SavedProjectCardProps {
  project: SavedProject;
  onSelect: () => void;
  onUpdate: (project: SavedProject) => void;
  onRemove: (projectId: string) => void;
}

const COLORS = [
  { name: 'gray', label: 'Sin categoría', bg: 'bg-gray-500', ring: 'ring-gray-300' },
  { name: 'blue', label: 'Interesante', bg: 'bg-blue-500', ring: 'ring-blue-300' },
  { name: 'yellow', label: 'En progreso', bg: 'bg-yellow-500', ring: 'ring-yellow-300' },
  { name: 'green', label: 'Aplicando', bg: 'bg-green-500', ring: 'ring-green-300' },
  { name: 'red', label: 'Descartado', bg: 'bg-red-500', ring: 'ring-red-300' },
];

const SavedProjectCard: React.FC<SavedProjectCardProps> = ({ project, onSelect, onUpdate, onRemove }) => {
  
  const handleColorChange = (color: string) => {
    onUpdate({ ...project, color });
  };
  
  const handleRemoveClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent onSelect from firing
    if(window.confirm(`¿Estás seguro de que quieres eliminar el proyecto "${project.concepto}"?`)) {
        onRemove(project.id);
    }
  };

  const currentProjectColor = COLORS.find(c => c.name === project.color) || COLORS[0];

  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex items-start gap-4 border-l-8" style={{ borderColor: currentProjectColor.bg.replace('bg-', '#').replace('-500', '') }}>
      <div className="flex-grow">
        <h4 className="font-bold text-slate-800">{project.concepto}</h4>
        <div className="flex items-center gap-2 mt-2">
          {COLORS.map(color => (
            <button
              key={color.name}
              title={color.label}
              onClick={() => handleColorChange(color.name)}
              className={`w-5 h-5 rounded-full ${color.bg} transition-transform hover:scale-125 focus:outline-none focus:ring-2 ${color.ring} ${project.color === color.name ? `ring-2 ring-offset-1 ${color.ring}` : ''}`}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2 items-end">
         <button
            onClick={onSelect}
            className="text-sm bg-slate-600 text-white font-semibold py-1 px-3 rounded-md hover:bg-slate-700 transition-colors"
        >
            Detalles
        </button>
         <button
            onClick={handleRemoveClick}
            className="text-xs text-red-500 hover:text-red-700 font-semibold"
            aria-label={`Eliminar ${project.concepto}`}
            title="Eliminar proyecto"
        >
            Eliminar
        </button>
      </div>
    </div>
  );
};

export default SavedProjectCard;
