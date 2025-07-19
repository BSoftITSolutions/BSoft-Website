import React, { useEffect } from 'react';
import { X, Code, Tag, FileText, Calendar, Users, Star, Award, TrendingUp, Zap, CheckCircle, ArrowRight, MessageSquare, Send } from 'lucide-react';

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

  // Navigation functions
  const handleStartProject = () => {
    onClose();
    // Navigate to contact page
    window.location.href = '/contact';
  };

  const handleContactExpert = () => {
    // WhatsApp integration
    const WHATSAPP_NUMBER = '917989653304';
    const projectContext = `Hi! I'm interested in the project "${project?.title}" (Project #${project?.id}) in the ${project?.domain} domain. I'd like to discuss this project and get more details about how you can help me with a similar solution.

Project Category: ${project?.category}
Technologies: ${project?.technologies}

I'm ready to start and would love to schedule a consultation.`;
    
    const encodedMessage = encodeURIComponent(projectContext);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
    onClose();
  };

  if (!isOpen || !project) return null;

  const techArray = project.technologies ? 
    project.technologies.split(',').map((tech: string) => tech.trim()) : 
    [];

  // Get domain-specific features and benefits
  const getDomainFeatures = (domain: string) => {
    const domainLower = domain.toLowerCase();
    
    if (domainLower.includes('ai') || domainLower.includes('ml')) {
      return {
        features: [
          { title: "Advanced Analytics", description: "Comprehensive data analysis and insights", icon: TrendingUp, color: "blue" },
          { title: "Predictive Modeling", description: "Future trend prediction capabilities", icon: Star, color: "purple" },
          { title: "Real-time Processing", description: "Live data processing and monitoring", icon: Zap, color: "green" },
          { title: "Scalable Architecture", description: "Designed for growth and performance", icon: Award, color: "orange" }
        ],
        benefits: [
          "Improve decision-making accuracy by 85%",
          "Reduce operational costs by 40%",
          "Automate complex data analysis tasks",
          "Scale processing capabilities seamlessly"
        ]
      };
    } else if (domainLower.includes('deep')) {
      return {
        features: [
          { title: "Neural Networks", description: "Advanced deep learning architectures", icon: TrendingUp, color: "purple" },
          { title: "Computer Vision", description: "Image and video processing capabilities", icon: Star, color: "blue" },
          { title: "Pattern Recognition", description: "Identify complex data patterns", icon: Zap, color: "green" },
          { title: "Model Optimization", description: "Efficient and accurate models", icon: Award, color: "orange" }
        ],
        benefits: [
          "Achieve state-of-the-art accuracy rates",
          "Process complex visual and textual data",
          "Reduce manual intervention by 90%",
          "Deploy across multiple platforms"
        ]
      };
    } else if (domainLower.includes('full') || domainLower.includes('stack')) {
      return {
        features: [
          { title: "Responsive Design", description: "Optimized for all devices and screens", icon: TrendingUp, color: "green" },
          { title: "API Integration", description: "Seamless third-party service integration", icon: Star, color: "blue" },
          { title: "Database Management", description: "Efficient data storage and retrieval", icon: Zap, color: "purple" },
          { title: "Security Features", description: "Enterprise-grade security implementation", icon: Award, color: "orange" }
        ],
        benefits: [
          "Reduce development time by 60%",
          "Ensure cross-platform compatibility",
          "Implement robust security measures",
          "Enable real-time user interactions"
        ]
      };
    } else if (domainLower.includes('cloud')) {
      return {
        features: [
          { title: "Auto-Scaling", description: "Automatic resource scaling based on demand", icon: TrendingUp, color: "cyan" },
          { title: "High Availability", description: "99.9% uptime with redundancy", icon: Star, color: "blue" },
          { title: "Cost Optimization", description: "Efficient resource utilization", icon: Zap, color: "green" },
          { title: "Global Deployment", description: "Worldwide content delivery", icon: Award, color: "orange" }
        ],
        benefits: [
          "Reduce infrastructure costs by 50%",
          "Scale globally with minimal effort",
          "Ensure 24/7 service availability",
          "Implement disaster recovery solutions"
        ]
      };
    } else if (domainLower.includes('cyber') || domainLower.includes('security')) {
      return {
        features: [
          { title: "Threat Detection", description: "Advanced threat identification and prevention", icon: TrendingUp, color: "red" },
          { title: "Encryption Protocols", description: "Military-grade data encryption", icon: Star, color: "blue" },
          { title: "Compliance Standards", description: "Meet industry security requirements", icon: Zap, color: "green" },
          { title: "24/7 Monitoring", description: "Continuous security surveillance", icon: Award, color: "orange" }
        ],
        benefits: [
          "Prevent 99.8% of cyber attacks",
          "Ensure regulatory compliance",
          "Protect sensitive data assets",
          "Minimize security breach risks"
        ]
      };
    } else {
      return {
        features: [
          { title: "User-Friendly Interface", description: "Intuitive design and easy navigation", icon: TrendingUp, color: "blue" },
          { title: "Performance Optimization", description: "Fast and efficient operations", icon: Star, color: "green" },
          { title: "Cross-Platform Support", description: "Works on all major platforms", icon: Zap, color: "purple" },
          { title: "Scalable Solution", description: "Grows with your needs", icon: Award, color: "orange" }
        ],
        benefits: [
          "Improve user engagement by 75%",
          "Reduce loading times significantly",
          "Ensure compatibility across devices",
          "Support growing user base"
        ]
      };
    }
  };

  const { features, benefits } = getDomainFeatures(project.domain);

  const getColorClasses = (color: string) => {
    const colors = {
      blue: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-800", icon: "text-blue-600" },
      green: { bg: "bg-green-50", border: "border-green-200", text: "text-green-800", icon: "text-green-600" },
      purple: { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-800", icon: "text-purple-600" },
      orange: { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-800", icon: "text-orange-600" },
      red: { bg: "bg-red-50", border: "border-red-200", text: "text-red-800", icon: "text-red-600" },
      cyan: { bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-800", icon: "text-cyan-600" }
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-blue-50 p-6 border-b border-gray-200">
          <div className="flex items-start justify-between">
            <div className="flex-1 pr-4">
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
                  Project #{project.id}
                </span>
                <span className="bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-medium">
                  {project.domain}
                </span>
                <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-medium">
                  Active
                </span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800 leading-tight mb-3">
                {project.title}
              </h2>
              <div className="flex items-center gap-4 text-gray-600">
                <div className="flex items-center gap-2">
                  <Tag size={16} />
                  <span className="font-medium">{project.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>Available Now</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} />
                  <span>Enterprise Ready</span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition-colors p-3 hover:bg-gray-100 rounded-full flex-shrink-0"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col" style={{ height: 'calc(90vh - 200px)' }}>
          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column - Project Details */}
              <div className="lg:col-span-2 space-y-8">
                {/* Technologies Section */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Code className="text-blue-600" size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Technologies & Tools</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {techArray.map((tech: string, index: number) => (
                      <span 
                        key={index} 
                        className="bg-blue-100 text-blue-800 px-4 py-2 rounded-xl text-sm font-medium border border-blue-200 hover:bg-blue-200 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description Section */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <FileText className="text-green-600" size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Project Overview</h3>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <p className="text-gray-700 leading-relaxed text-justify">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Key Features Section */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-purple-100 p-2 rounded-lg">
                      <Star className="text-purple-600" size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Key Features & Capabilities</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {features.map((feature, index) => {
                      const IconComponent = feature.icon;
                      const colorClasses = getColorClasses(feature.color);
                      return (
                        <div key={index} className={`${colorClasses.bg} rounded-xl p-5 border ${colorClasses.border} hover:shadow-md transition-all duration-200`}>
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg bg-white shadow-sm`}>
                              <IconComponent className={`w-5 h-5 ${colorClasses.icon}`} />
                            </div>
                            <div>
                              <h4 className={`font-bold ${colorClasses.text} mb-1`}>{feature.title}</h4>
                              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column - Project Stats & Benefits */}
              <div className="space-y-6">
                {/* Project Stats */}
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Award className="text-blue-600" size={20} />
                    Project Statistics
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Project ID</span>
                      <span className="font-bold text-blue-600">#{project.id}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Technologies</span>
                      <span className="font-bold text-green-600">{techArray.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Domain</span>
                      <span className="font-bold text-purple-600">{project.domain}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Status</span>
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">Available</span>
                    </div>
                  </div>
                </div>

                {/* Key Benefits */}
                <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={20} />
                    Key Benefits
                  </h3>
                  <div className="space-y-3">
                    {benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-gray-700 text-sm leading-relaxed">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Call to Action */}
                <div className="bg-blue-600 rounded-xl p-6 text-white">
                  <h3 className="text-lg font-bold mb-2">Ready to Get Started?</h3>
                  <p className="text-blue-100 text-sm mb-4">Transform your vision into reality with this proven solution.</p>
                  <button 
                    onClick={handleStartProject}
                    className="w-full bg-white text-blue-600 font-semibold py-3 px-4 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 mb-3"
                  >
                    Start Your Project
                    <ArrowRight size={16} />
                  </button>
                  <button 
                    onClick={handleContactExpert}
                    className="w-full bg-blue-500 hover:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare size={16} />
                    Chat with Expert
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Fixed Footer */}
          <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50 flex-shrink-0">
            <div className="text-sm text-gray-500">
              Press ESC to close or click outside to dismiss
            </div>
            <div className="flex gap-3">
              <button 
                onClick={onClose}
                className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium"
              >
                Close
              </button>
              <button 
                onClick={handleContactExpert}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
              >
                Contact Expert
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPopup;