import React, { useState, useEffect } from 'react';
import { X, Search, ChevronLeft, ChevronRight, Filter, Grid, List, Sparkles, TrendingUp, Code, Award, Eye } from 'lucide-react';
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
      description: "This comprehensive project leverages advanced machine learning algorithms to analyze criminal activity patterns and predict crime rates in different geographical areas. The system processes historical crime data, demographic information, and environmental factors to identify trends and hotspots."
    },
    {
      id: '2',
      domain: "AI/ML", 
      category: "Prediction Systems",
      title: "Customer Churn Prediction using Machine Learning",
      technologies: "Machine Learning, Python, Predictive Analytics, Data Science",
      description: "An intelligent customer retention system that predicts which customers are likely to discontinue services using advanced machine learning techniques. The model analyzes customer behavior patterns, transaction history, engagement metrics, and demographic data to identify at-risk customers."
    },
    {
      id: '3',
      domain: "Full Stack",
      category: "Banking", 
      title: "Java Based Banking Web Application",
      technologies: "Java, Spring Boot, MySQL, REST API, Security",
      description: "A comprehensive online banking platform built with robust Java architecture ensuring secure financial transactions and user-friendly banking experiences. The application features multi-factor authentication, encrypted data transmission, and real-time transaction processing capabilities."
    },
    {
      id: '4',
      domain: "Deep Learning",
      category: "Medical Diagnosis",
      title: "Brain Tumor Detection using Deep Learning",
      technologies: "Deep Learning, Computer Vision, TensorFlow, Medical Imaging",
      description: "An advanced medical imaging system that detects and classifies brain tumors from MRI scans using deep learning algorithms for improved diagnostic accuracy."
    },
    {
      id: '5',
      domain: "Cybersecurity",
      category: "Malware Detection",
      title: "Android Malware Prediction with ML",
      technologies: "Machine Learning, Security, Android, Threat Detection",
      description: "A mobile security system that predicts and detects Android malware using machine learning analysis of app behavior and system interactions."
    },
    {
      id: '6',
      domain: "Cloud",
      category: "Healthcare",
      title: "Patient Medical Data Connect System",
      technologies: "Python, PostgreSQL, Flask, Cloud Computing, Healthcare",
      description: "A comprehensive cloud-based healthcare information system designed to securely store and manage patient medical records across healthcare networks."
    }
  ];
};

// Get consistent color scheme for all domains
const getDomainColors = (_domain: string) => {
  // Single consistent blue theme for all domains
  return {
    bg: 'from-blue-500 to-blue-600',
    light: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    accent: 'bg-blue-500'
  };
};

// Enhanced Project Card Component
interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
  viewMode: 'grid' | 'list';
  domainColors: any;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onViewDetails, viewMode, domainColors }) => {
  const techArray = project.technologies ? 
    project.technologies.split(',').map((tech: string) => tech.trim()) : 
    [];
  
  if (viewMode === 'list') {
    return (
        <div className="group bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-4 border border-gray-100 hover:border-blue-300 backdrop-blur-sm">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div className={`${domainColors.light} ${domainColors.text} px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1.5`}>
                <Sparkles className="w-2.5 h-2.5" />
                #{project.id}
              </div>
              <span className="bg-gradient-to-r from-gray-100 to-gray-50 text-gray-700 px-2.5 py-0.5 rounded-full text-xs font-medium">
                {project.category}
              </span>
            </div>

            <h3 className="text-base font-bold text-gray-800 mb-1 leading-tight group-hover:text-blue-600 transition-colors">
              {project.title}
            </h3>

            <p className="text-gray-600 text-xs mb-2 line-clamp-2 leading-snug">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-2">
              {techArray.slice(0, 4).map((tech: string, index: number) => (
                <span
                  key={index}
                  className={`${domainColors.light} ${domainColors.text} px-1.5 py-0.5 rounded-md text-[11px] font-medium border ${domainColors.border}`}
                >
                  {tech}
                </span>
              ))}
              {techArray.length > 4 && (
                <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-md text-[11px] font-medium">
                  +{techArray.length - 4} more
                </span>
              )}
            </div>
          </div>

    <button
      onClick={() => onViewDetails(project)}
      className={`ml-3 bg-gradient-to-r ${domainColors.bg} bg-opacity-80 text-white py-1.5 px-3 rounded-lg text-xs font-semibold transition-all duration-300 hover:shadow-md transform hover:scale-105 flex items-center gap-1.5`}
    >
      <Eye className="w-3 h-3" />
      View
    </button>
  </div>
</div>

    );
  }
  
  return (
    <div className="group bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-500 p-5 border border-gray-100 hover:border-blue-300 transform hover:-translate-y-1 backdrop-blur-sm relative overflow-hidden">
      {/* Gradient overlay on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${domainColors.bg} opacity-0 group-hover:opacity-3 transition-opacity duration-500`}></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <div className={`${domainColors.light} ${domainColors.text} px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2`}>
            <Sparkles className="w-3 h-3" />
            #{project.id}
          </div>
          <span className="bg-gradient-to-r from-gray-100 to-gray-50 text-gray-700 px-2 py-1 rounded-md text-xs font-medium">
            {project.category}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-gray-800 mb-3 min-h-[3rem] leading-tight group-hover:text-blue-600 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
          {project.description}
        </p>
        
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-2">
            <Code className="w-3 h-3 text-gray-500" />
            <span className="text-xs font-medium text-gray-700">Technologies:</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {techArray.slice(0, 3).map((tech: string, index: number) => (
              <span 
                key={index} 
                className={`${domainColors.light} ${domainColors.text} px-2 py-1 rounded-md text-xs font-medium border ${domainColors.border} hover:shadow-sm transition-shadow`}
              >
                {tech}
              </span>
            ))}
            {techArray.length > 3 && (
              <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs font-medium">
                +{techArray.length - 3}
              </span>
            )}
          </div>
        </div>
        
        <button 
          onClick={() => onViewDetails(project)}
          className={`w-full bg-gradient-to-r ${domainColors.bg} bg-opacity-80 text-white py-2.5 px-4 rounded-lg text-sm font-semibold transition-all duration-300 hover:shadow-md transform hover:scale-105 flex items-center justify-center gap-2`}
        >
          <Eye className="w-4 h-4" />
          View Details
        </button>
      </div>
    </div>
  );
};

// Enhanced Loading Component
const LoadingSpinner: React.FC = () => (
  <div className="flex items-center justify-center py-16">
    <div className="text-center">
      <div className="relative mb-6">
        <div className="animate-spin rounded-full h-12 w-12 border-3 border-blue-200 border-t-blue-500 mx-auto"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-blue-500 animate-pulse" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-gray-700 mb-2">Loading Amazing Projects</h3>
      <p className="text-gray-500 mb-3 text-sm">Fetching the latest innovations just for you...</p>
      <div className="flex justify-center space-x-1">
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
      </div>
    </div>
  </div>
);

// Stats Component
const StatsSection: React.FC<{ projects: Project[], domainColors: any }> = ({ projects, domainColors }) => {
  const categories = [...new Set(projects.map(p => p.category))];
  const totalTech = new Set(projects.flatMap(p => p.technologies.split(',').map(t => t.trim()))).size;

  return (
    <div className="grid grid-cols-3 gap-2 mb-3"> {/* Always 3 in a row */}
      <div className={`${domainColors.light} rounded-lg p-2 border ${domainColors.border}`}>
        <div className="flex items-center gap-2">
          <div className={`${domainColors.accent} bg-opacity-80 p-1.5 rounded-lg`}>
            <TrendingUp className="w-3 h-3 text-white" />
          </div>
          <div>
            <div className="text-base font-bold text-gray-800">{projects.length}</div>
            <div className="text-xs text-gray-600">Projects</div>
          </div>
        </div>
      </div>

      <div className={`${domainColors.light} rounded-lg p-2 border ${domainColors.border}`}>
        <div className="flex items-center gap-2">
          <div className={`${domainColors.accent} bg-opacity-80 p-1.5 rounded-lg`}>
            <Award className="w-3 h-3 text-white" />
          </div>
          <div>
            <div className="text-base font-bold text-gray-800">{categories.length}</div>
            <div className="text-xs text-gray-600">Categories</div>
          </div>
        </div>
      </div>

      <div className={`${domainColors.light} rounded-lg p-2 border ${domainColors.border}`}>
        <div className="flex items-center gap-2">
          <div className={`${domainColors.accent} bg-opacity-80 p-1.5 rounded-lg`}>
            <Code className="w-3 h-3 text-white" />
          </div>
          <div>
            <div className="text-base font-bold text-gray-800">{totalTech}</div>
            <div className="text-xs text-gray-600">Tech</div>
          </div>
        </div>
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
  const [_dataSource, setDataSource] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const projectsPerPage = 9;
  
  const domainColors = getDomainColors(selectedDomain);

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
            setDataSource('Sample Data (Google Sheet fetch failed)');
          } else {
            setDataSource('Google Sheet Data');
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
  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / projectsPerPage));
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
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-xl border border-gray-200 flex flex-col">
        {/* Enhanced Header */}
        {/* Smaller Header */}
      <div className={`bg-gradient-to-r ${domainColors.bg} bg-opacity-80 p-3 text-white relative overflow-hidden flex-shrink-0`}>
        <div className="absolute inset-0 bg-black bg-opacity-5"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-white bg-opacity-15 p-1.5 rounded-lg backdrop-blur-sm">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-xl font-bold leading-tight">
                  {selectedDomain} Projects
                </h2>
                <p className="text-white text-opacity-90 text-sm leading-snug">
                  {filteredProjects.length} innovative project{filteredProjects.length !== 1 ? 's' : ''} ready to inspire
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-15 transition-all duration-300 p-1.5 rounded-lg backdrop-blur-sm"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      </div>


        {/* Enhanced Search and Filters */}
      <div className="p-3 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200 flex-shrink-0">
        {!loading && !error && (
          <StatsSection projects={projects} domainColors={domainColors} />
        )}

        <div className="flex flex-col lg:flex-row gap-2">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search
              className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={14}
            />
            <input
              type="text"
              placeholder="Search projects, technologies, categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm text-sm"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2">
            <div className="relative">
              <Filter
                className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={14}
              />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-7 pr-6 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent bg-white min-w-[150px] shadow-sm text-sm"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}{' '}
                    {category !== 'All' &&
                      `(${projects.filter((p) => p.category === category).length})`}
                  </option>
                ))}
              </select>
            </div>

            {/* Grid/List Toggle */}
            <div className="flex bg-white border border-gray-300 rounded-lg overflow-hidden shadow-sm">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 transition-all duration-300 ${
                  viewMode === 'grid'
                    ? `bg-gradient-to-r ${domainColors.bg} bg-opacity-80 text-white shadow-md`
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Grid size={14} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 transition-all duration-300 ${
                  viewMode === 'list'
                    ? `bg-gradient-to-r ${domainColors.bg} bg-opacity-80 text-white shadow-md`
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <List size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>


        {/* Enhanced Content - Made scrollable and flexible */}
        <div className="p-6 overflow-y-auto bg-gray-50 flex-1">
          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <div className="text-center py-16">
              <div className="bg-red-50 border border-red-200 rounded-xl p-6 max-w-md mx-auto">
                <div className="text-red-500 text-5xl mb-3">⚠️</div>
                <h3 className="text-lg font-bold text-red-700 mb-2">Oops! Something went wrong</h3>
                <p className="text-red-600 mb-4 text-sm">{error}</p>
                <button 
                  onClick={() => window.location.reload()} 
                  className={`bg-gradient-to-r ${domainColors.bg} bg-opacity-90 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 hover:shadow-md transform hover:scale-105`}
                >
                  Try Again
                </button>
              </div>
            </div>
          ) : currentProjects.length > 0 ? (
            <div className={viewMode === 'grid' ? 
              "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : 
              "space-y-4"
            }>
              {currentProjects.map(project => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  onViewDetails={handleViewDetails}
                  viewMode={viewMode}
                  domainColors={domainColors}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200 max-w-md mx-auto">
                <div className="text-gray-300 text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-gray-700 mb-3">No Projects Found</h3>
                <p className="text-gray-500 mb-6 text-sm leading-relaxed">
                  We couldn't find any projects matching your criteria. Try adjusting your search terms or explore different categories.
                </p>
                <button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                  }}
                  className={`bg-gradient-to-r ${domainColors.bg} bg-opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-md transform hover:scale-105 flex items-center gap-2 mx-auto`}
                >
                  <Sparkles className="w-4 h-4" />
                  Clear All Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Fixed Pagination Footer - Always visible */}
        <div className="flex items-center justify-between p-2.5 border-t border-gray-200 bg-white flex-shrink-0">
          <div className="text-gray-600 text-xs font-medium">
            {filteredProjects.length > 0 ? (
              <>
                Showing{' '}
                <span className="font-bold text-gray-800">
                  {startIndex + 1}-{Math.min(startIndex + projectsPerPage, filteredProjects.length)}
                </span>{' '}
                of{' '}
                <span className="font-bold text-gray-800">
                  {filteredProjects.length}
                </span>{' '}
                projects
              </>
            ) : (
              <span className="text-gray-500">No projects to display</span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1 || filteredProjects.length === 0}
              className="flex items-center px-2.5 py-1.5 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-medium text-[11px]"
            >
              <ChevronLeft size={14} className="mr-1" />
              Prev
            </button>

            <div className="flex gap-0.5">
              {filteredProjects.length > 0 &&
                [...Array(Math.min(5, totalPages))].map((_, index) => {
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
                      className={`px-2 py-1 rounded-md font-semibold transition-all duration-300 text-[11px] ${
                        currentPage === page
                          ? `bg-gradient-to-r ${domainColors.bg} bg-opacity-90 text-white shadow-md transform scale-105`
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
            </div>

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages || filteredProjects.length === 0}
              className="flex items-center px-2.5 py-1.5 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-medium text-[11px]"
            >
              Next
              <ChevronRight size={14} className="ml-1" />
            </button>
          </div>
        </div>

      </div>

      {/* Project Details Popup */}
      <ProjectDetailsPopup 
        isOpen={isDetailsOpen}
        onClose={handleCloseDetails}
        project={selectedProject}
      />
    </div>
  );
};

export default ProjectsPopup;