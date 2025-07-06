import React, { useEffect } from 'react';
import { X, Code, Tag, FileText } from 'lucide-react';

// Props interface
interface ProjectDetailsPopupProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    id: string;
    title: string;
    category: string;
    technologies: string;
    description: string;
    domain: string;
  } | null;
}

const ProjectDetailsPopup: React.FC<ProjectDetailsPopupProps> = ({ isOpen, onClose, project }) => {
  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const techArray = project.technologies ? 
    project.technologies.split(',').map((tech: string) => tech.trim()) : 
    [];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[85vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex-1 pr-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                Project #{project.id}
              </span>
              <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm font-medium">
                {project.domain}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 leading-tight">
              {project.title}
            </h2>
            <p className="text-gray-600 mt-2 flex items-center gap-2">
              <Tag size={16} />
              {project.category}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors p-2 hover:bg-gray-100 rounded-full flex-shrink-0"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(85vh - 140px)' }}>
          <div className="space-y-6">
            {/* Technologies Section */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Code className="text-blue-600" size={20} />
                <h3 className="text-lg font-semibold text-gray-800">Technologies Used</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {techArray.map((tech: string, index: number) => (
                  <span 
                    key={index} 
                    className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium hover:from-blue-200 hover:to-indigo-200 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Description Section */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <FileText className="text-green-600" size={20} />
                <h3 className="text-lg font-semibold text-gray-800">Project Description</h3>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-green-500">
                <p className="text-gray-700 leading-relaxed text-justify">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Key Features Section */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Key Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="font-medium text-blue-800">Advanced Analytics</span>
                  </div>
                  <p className="text-blue-700 text-sm">Comprehensive data analysis and insights</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="font-medium text-green-800">Real-time Processing</span>
                  </div>
                  <p className="text-green-700 text-sm">Live data processing and monitoring</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="font-medium text-purple-800">Scalable Architecture</span>
                  </div>
                  <p className="text-purple-700 text-sm">Designed for growth and performance</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="font-medium text-orange-800">User-Friendly Interface</span>
                  </div>
                  <p className="text-orange-700 text-sm">Intuitive design and easy navigation</p>
                </div>
              </div>
            </div>

            {/* Project Stats */}
            <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Project Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">#{project.id}</div>
                  <div className="text-sm text-gray-600">Project ID</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{techArray.length}</div>
                  <div className="text-sm text-gray-600">Technologies</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{project.domain}</div>
                  <div className="text-sm text-gray-600">Domain</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-500">
            Click outside or press ESC to close
          </div>
          <div className="flex gap-3">
            <button 
              onClick={onClose}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              Close
            </button>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
              Contact for Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPopup;