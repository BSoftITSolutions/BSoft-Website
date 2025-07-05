import React, { useState, useEffect } from 'react';
import { X, Search, ChevronLeft, ChevronRight, Filter, Calendar, Code, Tag, ArrowRight, Star } from 'lucide-react';
import ProjectDetailsPopup from './ProjectDetailsPopup';

// Types
interface Project {
  id: string;
  domain: string;
  category: string;
  title: string;
  technologies: string;
  description: string;
}

interface ProjectsPopupProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDomain: string;
}

// Your Google Sheet ID and GID
const SHEET_ID = '1kOEjTzFp7H-r4Ku2i1z31BcYUidr0-huc9DBkpQClSM';
const SHEET_GID = '726495227';

// Enhanced service to fetch projects from Google Sheets
const fetchProjectsFromSheet = async (): Promise<Project[]> => {
  try {
    console.log('🔍 Fetching data from Google Sheet...');
    
    const urls = [
      `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${SHEET_GID}`,
      `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=0`,
      `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv`,
      `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${SHEET_GID}`
    ];

    let csvText = '';
    let success = false;

    for (const url of urls) {
      try {
        console.log(`📡 Trying URL: ${url}`);
        const response = await fetch(url);
        if (response.ok) {
          csvText = await response.text();
          console.log('✅ Raw CSV response (first 500 chars):', csvText.substring(0, 500));
          success = true;
          break;
        }
      } catch (err) {
        console.log(`❌ Failed with URL: ${url}`, err);
        continue;
      }
    }

    if (!success || !csvText) {
      console.warn('⚠️ All fetch attempts failed, using sample data');
      return getSampleProjects();
    }
    
    const lines = csvText.split('\n').filter(line => line.trim());
    console.log(`📊 Found ${lines.length} lines in CSV`);
    
    if (lines.length <= 1) {
      console.warn('⚠️ No data rows found, using sample data');
      return getSampleProjects();
    }
    
    // Log the header row
    console.log('📋 Header row:', lines[0]);
    
    const projects: Project[] = [];
    
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      
      if (i <= 5) {
        console.log(`🔍 Processing line ${i}:`, line);
      }
      
      const values = parseCSVLine(line);
      
      if (i <= 5) {
        console.log(`📝 Parsed values for line ${i}:`, values);
        console.log(`📏 Number of columns: ${values.length}`);
      }
      
      if (values.length >= 5 && values[3]) {
        const project: Project = {
          id: values[0] || i.toString(),
          domain: values[1] || 'Unknown',
          category: values[2] || 'Uncategorized', 
          title: values[3] || 'Untitled Project',
          technologies: values[4] || 'Not specified',
          description: values[5] || 'No description available'
        };
        
        if (i <= 5) {
          console.log(`✅ Created project ${i}:`, project);
        }
        projects.push(project);
      } else {
        if (i <= 5) {
          console.log(`❌ Skipped line ${i} - insufficient data or missing title`);
        }
      }
    }
    
    console.log(`🎯 Successfully parsed ${projects.length} projects total`);
    return projects.length > 0 ? projects : getSampleProjects();
    
  } catch (error) {
    console.error('💥 Error fetching projects:', error);
    return getSampleProjects();
  }
};

// Enhanced CSV parsing function
const parseCSVLine = (line: string): string[] => {
  const values: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    const nextChar = line[i + 1];
    
    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        // Escaped quote
        current += '"';
        i++; // Skip next quote
      } else {
        // Toggle quote state
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      // End of field
      values.push(current.trim());
      current = '';
    } else if (char === '\t' && !inQuotes) {
      // Tab separator
      values.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  
  // Add the last field
  values.push(current.trim());
  
  // Clean up values
  return values.map(val => val.replace(/^"|"$/g, '').trim());
};

// Enhanced sample data with descriptions
const getSampleProjects = (): Project[] => {
  console.log('🔄 Using sample/fallback data');
  return [
    {
      id: '1',
      domain: "AI/ML",
      category: "Crime Analysis",
      title: "Identifying Criminal Activity Patterns for Investigating Crimes",
      technologies: "Machine Learning, Python, Data Analytics, Pattern Recognition",
      description: "This comprehensive project leverages advanced machine learning algorithms to analyze criminal activity patterns and predict crime rates in different geographical areas. The system processes historical crime data, demographic information, and environmental factors to identify trends and hotspots, helping law enforcement agencies make data-driven decisions for crime prevention and resource allocation."
    },
    {
      id: '2',
      domain: "AI/ML", 
      category: "Prediction Systems",
      title: "Customer Churn Prediction using Machine Learning",
      technologies: "Machine Learning, Python, Pandas, Scikit-learn",
      description: "An intelligent customer retention system that predicts which customers are likely to discontinue services using advanced machine learning techniques. The model analyzes customer behavior patterns, transaction history, engagement metrics, and demographic data to identify at-risk customers, enabling proactive retention strategies and reducing business revenue loss."
    },
    {
      id: '3',
      domain: "Full Stack",
      category: "Banking", 
      title: "Java Based Banking Web Application",
      technologies: "Java, Spring Boot, MySQL, React, REST API",
      description: "A comprehensive online banking platform built with robust Java architecture ensuring secure financial transactions and user-friendly banking experiences. The application features multi-factor authentication, encrypted data transmission, real-time transaction processing, account management, loan applications, and comprehensive financial reporting capabilities."
    },
    {
      id: '4',
      domain: "Deep Learning",
      category: "Medical Diagnosis",
      title: "Brain Tumor Detection using Deep Learning",
      technologies: "TensorFlow, Keras, CNN, Computer Vision, Python",
      description: "An advanced medical imaging system that detects and classifies brain tumors from MRI scans using deep learning algorithms for improved diagnostic accuracy. The system employs convolutional neural networks to analyze brain imaging data, providing radiologists with AI-assisted diagnosis tools that enhance detection rates and reduce diagnostic time."
    },
    {
      id: '5',
      domain: "Cybersecurity",
      category: "Malware Detection",
      title: "Android Malware Prediction with ML",
      technologies: "Machine Learning, Android SDK, Python, Security Analysis",
      description: "A mobile security system that predicts and detects Android malware using machine learning analysis of app behavior and system interactions. The solution monitors application permissions, network activities, and system calls to identify potentially malicious applications before they can compromise device security."
    },
    {
      id: '6',
      domain: "Cloud",
      category: "Healthcare",
      title: "Patient Medical Data Connect System",
      technologies: "Python, PostgreSQL, Flask, AWS, Docker",
      description: "A comprehensive cloud-based healthcare information system designed to securely store and manage patient medical records across healthcare networks. The platform ensures HIPAA compliance, provides real-time access to medical history, and facilitates seamless communication between healthcare providers while maintaining the highest security standards."
    },
    {
      id: '7',
      domain: "App Development",
      category: "E-Commerce",
      title: "React Native Shopping App with Payment Integration",
      technologies: "React Native, Node.js, MongoDB, Stripe API",
      description: "A feature-rich mobile shopping application built with React Native, providing seamless e-commerce experience with secure payment processing, user authentication, product catalog, shopping cart, order tracking, and push notifications for enhanced customer engagement."
    },
    {
      id: '8',
      domain: "AI/ML",
      category: "Computer Vision",
      title: "Real-time Object Detection and Tracking System",
      technologies: "OpenCV, YOLO, Python, Deep Learning",
      description: "An advanced computer vision system capable of real-time object detection and tracking using state-of-the-art deep learning models. The application processes live video feeds to identify, classify, and track multiple objects simultaneously with high accuracy and performance."
    }
  ];
};

// Enhanced Project Card Component
interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onViewDetails, index }) => {
  const techArray = project.technologies ? 
    project.technologies.split(',').map((tech: string) => tech.trim()) : 
    [];
  
  const truncatedDescription = project.description && project.description.length > 120 
    ? project.description.substring(0, 120) + '...' 
    : project.description;

  // Domain-based color schemes
  const getDomainColor = (domain: string) => {
    const domainLower = domain.toLowerCase();
    if (domainLower.includes('ai') || domainLower.includes('ml')) {
      return 'from-purple-500 to-indigo-600';
    } else if (domainLower.includes('deep')) {
      return 'from-blue-500 to-cyan-600';
    } else if (domainLower.includes('full') || domainLower.includes('stack')) {
      return 'from-green-500 to-emerald-600';
    } else if (domainLower.includes('cloud')) {
      return 'from-sky-500 to-blue-600';
    } else if (domainLower.includes('cyber') || domainLower.includes('security')) {
      return 'from-red-500 to-pink-600';
    } else if (domainLower.includes('app')) {
      return 'from-orange-500 to-yellow-600';
    }
    return 'from-gray-500 to-gray-600';
  };

  return (
    <div 
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2 overflow-hidden"
      style={{
        animationDelay: `${index * 100}ms`
      }}
    >
      {/* Header with gradient */}
      <div className={`bg-gradient-to-r ${getDomainColor(project.domain)} p-6 text-white relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full transform translate-x-16 -translate-y-16"></div>
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-3">
            <span className="bg-white bg-opacity-20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
              {project.category}
            </span>
            <Star className="w-5 h-5 opacity-70" />
          </div>
          <h3 className="text-lg font-bold leading-tight mb-2 group-hover:text-yellow-200 transition-colors">
            {project.title}
          </h3>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        {/* Description */}
        {truncatedDescription && (
          <div className="mb-4">
            <p className="text-gray-600 text-sm leading-relaxed">
              {truncatedDescription}
            </p>
          </div>
        )}
        
        {/* Technologies */}
        <div className="mb-6">
          <div className="flex items-center mb-3">
            <Code className="w-4 h-4 text-gray-500 mr-2" />
            <h4 className="text-sm font-semibold text-gray-700">Technologies</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {techArray.slice(0, 4).map((tech: string, techIndex: number) => (
              <span 
                key={techIndex} 
                className="bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium hover:from-blue-100 hover:to-indigo-100 transition-all duration-200 border border-blue-200"
              >
                {tech}
              </span>
            ))}
            {techArray.length > 4 && (
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">
                +{techArray.length - 4} more
              </span>
            )}
          </div>
        </div>
        
        {/* Action Button */}
        <button 
          onClick={() => onViewDetails(project)}
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105 flex items-center justify-center group"
        >
          <span>View Project Details</span>
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

// Enhanced Loading Component
const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center py-16">
    <div className="relative">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-100"></div>
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent absolute top-0 left-0"></div>
    </div>
    <div className="mt-6 text-center">
      <p className="text-gray-600 font-medium">Loading amazing projects...</p>
      <p className="text-gray-400 text-sm mt-1">Please wait while we fetch the latest data</p>
    </div>
  </div>
);

// Enhanced Stats Component
const ProjectStats: React.FC<{ projects: Project[], filteredCount: number }> = ({ projects, filteredCount }) => {
  const categories = [...new Set(projects.map(p => p.category))].length;
  const technologies = [...new Set(projects.flatMap(p => p.technologies.split(',').map(t => t.trim())))].length;
  
  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl text-center border border-blue-100">
        <div className="text-2xl font-bold text-blue-600">{filteredCount}</div>
        <div className="text-xs text-blue-500 font-medium">Projects</div>
      </div>
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl text-center border border-green-100">
        <div className="text-2xl font-bold text-green-600">{categories}</div>
        <div className="text-xs text-green-500 font-medium">Categories</div>
      </div>
      <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 rounded-xl text-center border border-purple-100">
        <div className="text-2xl font-bold text-purple-600">{technologies}</div>
        <div className="text-xs text-purple-500 font-medium">Technologies</div>
      </div>
    </div>
  );
};

// Main Projects Popup Component
const ProjectsPopup: React.FC<ProjectsPopupProps> = ({ isOpen, onClose, selectedDomain }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const projectsPerPage = 6; // Reduced for better visual balance

  // Handle view details
  const handleViewDetails = (project: Project) => {
    console.log('🔍 Selected project for details:', project);
    setSelectedProject(project);
    setIsDetailsOpen(true);
  };

  const handleCloseDetails = () => {
    setIsDetailsOpen(false);
    setSelectedProject(null);
  };

  // Fetch projects when popup opens
  useEffect(() => {
    if (isOpen && selectedDomain) {
      console.log(`🚀 Popup opened for domain: ${selectedDomain}`);
      setLoading(true);
      setError('');
      setSearchTerm('');
      setSelectedCategory('All');
      setCurrentPage(1);
      
      fetchProjectsFromSheet()
        .then(data => {
          console.log(`📊 Received ${data.length} total projects`);
          
          // Set data source for debugging
          if (data.length <= 6 && data[0]?.title?.includes('Criminal Activity')) {
            setDataSource('Sample Data');
          } else {
            setDataSource('Live Data');
          }
          
          // Filter projects by domain
          const domainProjects = data.filter(project => {
            const projectDomain = project.domain.toLowerCase();
            const targetDomain = selectedDomain.toLowerCase();
            
            console.log(`🔍 Checking project domain "${projectDomain}" against target "${targetDomain}"`);
            
            // Enhanced domain matching
            if (targetDomain.includes('ai') || targetDomain.includes('ml')) {
              return projectDomain.includes('ai') || projectDomain.includes('ml');
            }
            if (targetDomain.includes('deep')) {
              return projectDomain.includes('deep');
            }
            if (targetDomain.includes('full') || targetDomain.includes('stack')) {
              return projectDomain.includes('full') || projectDomain.includes('stack');
            }
            if (targetDomain.includes('cloud')) {
              return projectDomain.includes('cloud');
            }
            if (targetDomain.includes('cyber') || targetDomain.includes('security')) {
              return projectDomain.includes('cyber') || projectDomain.includes('security');
            }
            if (targetDomain.includes('app')) {
              return projectDomain.includes('app');
            }
            
            return projectDomain.includes(targetDomain) || targetDomain.includes(projectDomain);
          });
          
          console.log(`✅ Filtered to ${domainProjects.length} projects for domain ${selectedDomain}`);
          setProjects(domainProjects);
          setFilteredProjects(domainProjects);
          setLoading(false);
        })
        .catch(error => {
          console.error('💥 Error:', error);
          setError('Failed to load projects. Please try again.');
          setDataSource('Error');
          setLoading(false);
        });
    }
  }, [isOpen, selectedDomain]);

  // Get unique categories
  const categories = ['All', ...new Set(projects.map(p => p.category).filter(Boolean))];

  // Filter projects
  useEffect(() => {
    let filtered = projects;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.technologies.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProjects(filtered);
    setCurrentPage(1);
  }, [projects, searchTerm, selectedCategory]);

  // Pagination
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
  const startIndex = (currentPage - 1) * projectsPerPage;
  const currentProjects = filteredProjects.slice(startIndex, startIndex + projectsPerPage);

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  // Handle escape key and body scroll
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-7xl w-full max-h-[95vh] overflow-hidden shadow-2xl animate-in fade-in duration-300">
        {/* Enhanced Header */}
        <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full transform translate-x-32 -translate-y-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full transform -translate-x-24 translate-y-24"></div>
          
          <div className="relative z-10 flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-3">
                <div className="w-3 h-3 bg-yellow-400 rounded-full mr-3 animate-pulse"></div>
                <span className="text-blue-100 text-sm font-medium uppercase tracking-wide">
                  Project Portfolio
                </span>
              </div>
              <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                {selectedDomain} Projects
              </h2>
              <div className="flex items-center gap-6 text-blue-100">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="text-sm">Latest Projects</span>
                </div>
                <div className="flex items-center">
                  <Tag className="w-4 h-4 mr-2" />
                  <span className="text-sm bg-blue-500 bg-opacity-30 px-2 py-1 rounded-full">
                    {dataSource}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-blue-200 transition-colors p-3 hover:bg-white hover:bg-opacity-10 rounded-full backdrop-blur-sm"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Enhanced Search and Filters */}
        <div className="p-8 bg-gradient-to-b from-gray-50 to-white border-b border-gray-100">
          <ProjectStats projects={projects} filteredCount={filteredProjects.length} />
          
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search projects, technologies, or descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm text-gray-700 placeholder-gray-400"
              />
            </div>

            <div className="relative">
              <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-12 pr-8 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm text-gray-700 min-w-[200px] appearance-none cursor-pointer"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category} {category !== 'All' && `(${projects.filter(p => p.category === category).length})`}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Enhanced Content */}
        <div className="p-8 overflow-y-auto bg-gray-50" style={{ maxHeight: 'calc(95vh - 280px)' }}>
          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <X className="w-10 h-10 text-red-500" />
              </div>
              <div className="text-red-600 text-xl font-semibold mb-2">⚠️ {error}</div>
              <p className="text-gray-500 mb-6">We're having trouble loading the projects right now.</p>
              <button 
                onClick={() => window.location.reload()} 
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-medium transition-colors"
              >
                Refresh Page
              </button>
            </div>
          ) : currentProjects.length > 0 ? (
            <>
              {/* Enhanced Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-10">
                {currentProjects.map((project, index) => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    onViewDetails={handleViewDetails}
                    index={index}
                  />
                ))}
              </div>

              {/* Enhanced Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 mt-12 pb-4">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="flex items-center px-6 py-3 bg-white text-gray-600 rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm border border-gray-200"
                  >
                    <ChevronLeft size={18} />
                    <span className="ml-1">Previous</span>
                  </button>

                  <div className="flex gap-2">
                    {[...Array(Math.min(5, totalPages))].map((_, index) => {
                      let page;
                      if (totalPages <= 5) {
                        page = index + 1;
                      } else if (currentPage <= 3) {
                        page = index + 1;
                      } else if (currentPage >= totalPages - 2) {
                        page = totalPages - 4 + index;
                      } else {
                        page = currentPage - 2 + index;
                      }

                      return (
                        <button
                          key={page}
                          onClick={() => goToPage(page)}
                          className={`w-12 h-12 rounded-xl font-semibold transition-all ${
                            currentPage === page
                              ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg transform scale-110'
                              : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="flex items-center px-6 py-3 bg-white text-gray-600 rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm border border-gray-200"
                  >
                    <span className="mr-1">Next</span>
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">No projects found</h3>
              <p className="text-gray-500 text-lg mb-2">We couldn't find any projects matching your criteria.</p>
              <p className="text-gray-400 text-sm mb-8">Try adjusting your search terms or category filter.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-medium transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Project Details Popup */}
      <ProjectDetailsPopup 
        isOpen={isDetailsOpen}
        onClose={handleCloseDetails}
        project={selectedProject}
      />
      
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
          animation: animate-in 0.2s ease-out;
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
        
        /* Fade in animation for cards */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .group:nth-child(1) { animation: fadeInUp 0.6s ease-out 0.1s both; }
        .group:nth-child(2) { animation: fadeInUp 0.6s ease-out 0.2s both; }
        .group:nth-child(3) { animation: fadeInUp 0.6s ease-out 0.3s both; }
        .group:nth-child(4) { animation: fadeInUp 0.6s ease-out 0.4s both; }
        .group:nth-child(5) { animation: fadeInUp 0.6s ease-out 0.5s both; }
        .group:nth-child(6) { animation: fadeInUp 0.6s ease-out 0.6s both; }
      `}</style>
    </div>
  );
};

export default ProjectsPopup;