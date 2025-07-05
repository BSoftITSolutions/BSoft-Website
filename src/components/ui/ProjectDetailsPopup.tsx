import React, { useEffect, useState } from 'react';
import { X, Code, Tag, FileText, Clock, Users, Star, ExternalLink, Download, Share2, Heart, Eye, TrendingUp, Award, Zap, Shield, Cpu, Database } from 'lucide-react';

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
  const [activeTab, setActiveTab] = useState<'overview' | 'technical' | 'features'>('overview');
  const [isLiked, setIsLiked] = useState(false);
  const [viewCount] = useState(Math.floor(Math.random() * 500) + 100);
  const [likes, setLikes] = useState(Math.floor(Math.random() * 50) + 10);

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

  // Domain-based color schemes and icons
  const getDomainInfo = (domain: string) => {
    const domainLower = domain.toLowerCase();
    if (domainLower.includes('ai') || domainLower.includes('ml')) {
      return { 
        gradient: 'from-purple-500 via-indigo-500 to-blue-500',
        bgGradient: 'from-purple-50 to-indigo-50',
        icon: <Cpu className="w-6 h-6" />,
        accent: 'purple'
      };
    } else if (domainLower.includes('deep')) {
      return { 
        gradient: 'from-blue-500 via-cyan-500 to-teal-500',
        bgGradient: 'from-blue-50 to-cyan-50',
        icon: <Zap className="w-6 h-6" />,
        accent: 'blue'
      };
    } else if (domainLower.includes('full') || domainLower.includes('stack')) {
      return { 
        gradient: 'from-green-500 via-emerald-500 to-teal-500',
        bgGradient: 'from-green-50 to-emerald-50',
        icon: <Database className="w-6 h-6" />,
        accent: 'green'
      };
    } else if (domainLower.includes('cloud')) {
      return { 
        gradient: 'from-sky-500 via-blue-500 to-indigo-500',
        bgGradient: 'from-sky-50 to-blue-50',
        icon: <TrendingUp className="w-6 h-6" />,
        accent: 'sky'
      };
    } else if (domainLower.includes('cyber') || domainLower.includes('security')) {
      return { 
        gradient: 'from-red-500 via-pink-500 to-rose-500',
        bgGradient: 'from-red-50 to-pink-50',
        icon: <Shield className="w-6 h-6" />,
        accent: 'red'
      };
    } else if (domainLower.includes('app')) {
      return { 
        gradient: 'from-orange-500 via-amber-500 to-yellow-500',
        bgGradient: 'from-orange-50 to-amber-50',
        icon: <Star className="w-6 h-6" />,
        accent: 'orange'
      };
    }
    return { 
      gradient: 'from-gray-500 via-slate-500 to-gray-600',
      bgGradient: 'from-gray-50 to-slate-50',
      icon: <Award className="w-6 h-6" />,
      accent: 'gray'
    };
  };

  const domainInfo = getDomainInfo(project.domain);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  // Generate mock project metrics
  const projectMetrics = {
    complexity: Math.floor(Math.random() * 5) + 3, // 3-8
    duration: Math.floor(Math.random() * 8) + 2, // 2-10 weeks
    teamSize: Math.floor(Math.random() * 6) + 2, // 2-8 people
    rating: (Math.random() * 2 + 3).toFixed(1) // 3.0-5.0
  };

  // Generate key features based on domain
  const getKeyFeatures = () => {
    const domainLower = project.domain.toLowerCase();
    if (domainLower.includes('ai') || domainLower.includes('ml')) {
      return [
        { title: "Machine Learning Models", desc: "Advanced ML algorithms for data analysis", color: "purple" },
        { title: "Predictive Analytics", desc: "Forecast trends and patterns", color: "indigo" },
        { title: "Data Visualization", desc: "Interactive charts and dashboards", color: "blue" },
        { title: "Real-time Processing", desc: "Live data analysis and insights", color: "cyan" }
      ];
    } else if (domainLower.includes('full') || domainLower.includes('stack')) {
      return [
        { title: "Responsive Design", desc: "Mobile-first responsive interface", color: "green" },
        { title: "API Integration", desc: "RESTful API design and implementation", color: "emerald" },
        { title: "Database Management", desc: "Efficient data storage and retrieval", color: "teal" },
        { title: "User Authentication", desc: "Secure login and authorization", color: "cyan" }
      ];
    } else if (domainLower.includes('cloud')) {
      return [
        { title: "Scalable Architecture", desc: "Auto-scaling cloud infrastructure", color: "sky" },
        { title: "Load Balancing", desc: "Distributed traffic management", color: "blue" },
        { title: "Monitoring & Analytics", desc: "Real-time performance tracking", color: "indigo" },
        { title: "High Availability", desc: "99.9% uptime guarantee", color: "purple" }
      ];
    } else if (domainLower.includes('cyber') || domainLower.includes('security')) {
      return [
        { title: "Threat Detection", desc: "Advanced security monitoring", color: "red" },
        { title: "Encryption", desc: "End-to-end data protection", color: "pink" },
        { title: "Compliance", desc: "Industry standard compliance", color: "rose" },
        { title: "Incident Response", desc: "Automated security responses", color: "orange" }
      ];
    }
    return [
      { title: "High Performance", desc: "Optimized for speed and efficiency", color: "blue" },
      { title: "User Experience", desc: "Intuitive and engaging interface", color: "green" },
      { title: "Reliability", desc: "Robust and stable performance", color: "purple" },
      { title: "Innovation", desc: "Cutting-edge technology implementation", color: "orange" }
    ];
  };

  const keyFeatures = getKeyFeatures();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl animate-in fade-in duration-300">
        {/* Enhanced Header */}
        <div className={`relative bg-gradient-to-r ${domainInfo.gradient} p-8 text-white overflow-hidden`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full transform translate-x-32 -translate-y-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full transform -translate-x-24 translate-y-24"></div>
          
          <div className="relative z-10 flex items-start justify-between">
            <div className="flex-1 pr-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  {domainInfo.icon}
                </div>
                <div className="flex gap-3">
                  <span className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                    Project #{project.id}
                  </span>
                  <span className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                    {project.domain}
                  </span>
                </div>
              </div>
              <h2 className="text-3xl font-bold mb-3 leading-tight">
                {project.title}
              </h2>
              <div className="flex items-center gap-6 text-white text-opacity-90">
                <div className="flex items-center gap-2">
                  <Tag size={16} />
                  <span>{project.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye size={16} />
                  <span>{viewCount} views</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star size={16} />
                  <span>{projectMetrics.rating}/5.0</span>
                </div>
              </div>
            </div>
            
            {/* Header Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleLike}
                className={`p-3 rounded-full backdrop-blur-sm transition-all ${
                  isLiked 
                    ? 'bg-white bg-opacity-30 text-red-200' 
                    : 'bg-white bg-opacity-10 hover:bg-opacity-20 text-white'
                }`}
              >
                <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
              </button>
              <button className="p-3 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full backdrop-blur-sm transition-all">
                <Share2 size={20} />
              </button>
              <button
                onClick={onClose}
                className="p-3 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full backdrop-blur-sm transition-all"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Project Metrics Bar */}
        <div className={`bg-gradient-to-r ${domainInfo.bgGradient} px-8 py-4 border-b border-gray-100`}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">{projectMetrics.complexity}/10</div>
              <div className="text-sm text-gray-600">Complexity</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">{projectMetrics.duration}w</div>
              <div className="text-sm text-gray-600">Duration</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">{projectMetrics.teamSize}</div>
              <div className="text-sm text-gray-600">Team Size</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">{likes}</div>
              <div className="text-sm text-gray-600">Likes</div>
            </div>
          </div>
        </div>

        {/* Enhanced Tab Navigation */}
        <div className="px-8 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex gap-1">
            {[
              { id: 'overview', label: 'Overview', icon: <FileText size={16} /> },
              { id: 'technical', label: 'Technical', icon: <Code size={16} /> },
              { id: 'features', label: 'Features', icon: <Star size={16} /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-sm border border-blue-100'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Enhanced Content */}
        <div className="p-8 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 280px)' }}>
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Description Section */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <FileText className="text-green-600" size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Project Description</h3>
                </div>
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-6 border border-gray-200">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Project Timeline */}
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Project Timeline</h3>
                <div className="space-y-4">
                  {[
                    { phase: 'Planning & Analysis', status: 'completed', duration: '2 weeks' },
                    { phase: 'Development & Implementation', status: 'completed', duration: '6 weeks' },
                    { phase: 'Testing & Deployment', status: 'completed', duration: '2 weeks' },
                    { phase: 'Maintenance & Support', status: 'ongoing', duration: 'Ongoing' }
                  ].map((phase, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200">
                      <div className={`w-4 h-4 rounded-full ${
                        phase.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'
                      }`}></div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-800">{phase.phase}</div>
                        <div className="text-sm text-gray-600">{phase.duration}</div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        phase.status === 'completed' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {phase.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'technical' && (
            <div className="space-y-8">
              {/* Technologies Section */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Code className="text-blue-600" size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Technology Stack</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {techArray.map((tech: string, index: number) => (
                    <div 
                      key={index} 
                      className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-xl text-sm font-medium hover:from-blue-100 hover:to-indigo-100 transition-all text-center"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture Overview */}
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Architecture Overview</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-2xl border border-purple-200">
                    <h4 className="font-semibold text-purple-800 mb-2">Frontend</h4>
                    <p className="text-purple-700 text-sm">Modern, responsive user interface built with latest web technologies</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200">
                    <h4 className="font-semibold text-green-800 mb-2">Backend</h4>
                    <p className="text-green-700 text-sm">Robust server architecture with efficient data processing</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl border border-blue-200">
                    <h4 className="font-semibold text-blue-800 mb-2">Database</h4>
                    <p className="text-blue-700 text-sm">Optimized data storage and retrieval systems</p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-2xl border border-orange-200">
                    <h4 className="font-semibold text-orange-800 mb-2">Infrastructure</h4>
                    <p className="text-orange-700 text-sm">Cloud-based deployment with high availability</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="space-y-8">
              {/* Key Features */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Star className="text-purple-600" size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Key Features</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {keyFeatures.map((feature, index) => (
                    <div 
                      key={index} 
                      className={`bg-gradient-to-br from-${feature.color}-50 to-${feature.color}-100 rounded-2xl p-6 border border-${feature.color}-200 hover:shadow-lg transition-all duration-300`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-3 h-3 bg-${feature.color}-500 rounded-full mt-2 flex-shrink-0`}></div>
                        <div>
                          <h4 className={`font-bold text-${feature.color}-800 mb-2 text-lg`}>{feature.title}</h4>
                          <p className={`text-${feature.color}-700 text-sm leading-relaxed`}>{feature.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Performance Metrics */}
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Performance Metrics</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Load Time', value: '< 2s', color: 'green' },
                    { label: 'Uptime', value: '99.9%', color: 'blue' },
                    { label: 'Security Score', value: 'A+', color: 'purple' },
                    { label: 'User Rating', value: '4.8/5', color: 'orange' }
                  ].map((metric, index) => (
                    <div key={index} className="bg-white p-6 rounded-2xl border border-gray-200 text-center hover:shadow-lg transition-all">
                      <div className={`text-2xl font-bold text-${metric.color}-600 mb-1`}>{metric.value}</div>
                      <div className="text-sm text-gray-600">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Enhanced Footer */}
        <div className="flex items-center justify-between p-8 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-blue-50">
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-500">
              <Clock size={14} className="inline mr-1" />
              Last updated: {new Date().toLocaleDateString()}
            </div>
            <div className="text-sm text-gray-500">
              <Users size={14} className="inline mr-1" />
              {projectMetrics.teamSize} contributors
            </div>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-xl transition-all font-medium">
              <Download size={16} />
              Download
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl transition-all font-medium shadow-lg">
              <ExternalLink size={16} />
              Contact for Details
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes animate-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-in {
          animation: animate-in 0.3s ease-out;
        }
        
        /* Custom scrollbar */
        .overflow-y-auto::-webkit-scrollbar {
          width: 6px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 3px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default ProjectDetailsPopup;