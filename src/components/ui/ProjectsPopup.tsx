import React, { useState, useEffect } from 'react';
import { X, Search, ChevronLeft, ChevronRight } from 'lucide-react';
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
      technologies: "Machine Learning, Python",
      description: "This comprehensive project leverages advanced machine learning algorithms to analyze criminal activity patterns and predict crime rates in different geographical areas. The system processes historical crime data, demographic information, and environmental factors to identify trends and hotspots."
    },
    {
      id: '2',
      domain: "AI/ML", 
      category: "Prediction Systems",
      title: "Customer Churn Prediction using Machine Learning",
      technologies: "Machine Learning, Python",
      description: "An intelligent customer retention system that predicts which customers are likely to discontinue services using advanced machine learning techniques. The model analyzes customer behavior patterns, transaction history, engagement metrics, and demographic data to identify at-risk customers."
    },
    {
      id: '3',
      domain: "Full Stack",
      category: "Banking", 
      title: "Java Based Banking Web Application",
      technologies: "Java, Web Development",
      description: "A comprehensive online banking platform built with robust Java architecture ensuring secure financial transactions and user-friendly banking experiences. The application features multi-factor authentication, encrypted data transmission, and real-time transaction processing capabilities."
    },
    {
      id: '4',
      domain: "Deep Learning",
      category: "Medical Diagnosis",
      title: "Brain Tumor Detection using Deep Learning",
      technologies: "Deep Learning, Computer Vision",
      description: "An advanced medical imaging system that detects and classifies brain tumors from MRI scans using deep learning algorithms for improved diagnostic accuracy."
    },
    {
      id: '5',
      domain: "Cybersecurity",
      category: "Malware Detection",
      title: "Android Malware Prediction with ML",
      technologies: "Machine Learning, Security",
      description: "A mobile security system that predicts and detects Android malware using machine learning analysis of app behavior and system interactions."
    },
    {
      id: '6',
      domain: "Cloud",
      category: "Healthcare",
      title: "Patient Medical Data Connect System",
      technologies: "Python, PostgreSQL, Flask",
      description: "A comprehensive cloud-based healthcare information system designed to securely store and manage patient medical records across healthcare networks."
    }
  ];
};

// Project Card Component
interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onViewDetails }) => {
  const techArray = project.technologies ? 
    project.technologies.split(',').map((tech: string) => tech.trim()) : 
    [];
  
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-200 hover:border-blue-300 transform hover:-translate-y-1">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 min-h-[3.5rem] leading-tight">
          {project.title}
        </h3>
        <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium mb-3">
          {project.category}
        </span>
      </div>
      
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-600 mb-2">Technologies:</h4>
        <div className="flex flex-wrap gap-2">
          {techArray.map((tech: string, index: number) => (
            <span 
              key={index} 
              className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs hover:bg-gray-200 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      
      <button 
        onClick={() => onViewDetails(project)}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200 hover:shadow-md"
      >
        View Details
      </button>
    </div>
  );
};

// Loading Component
const LoadingSpinner: React.FC = () => (
  <div className="flex items-center justify-center py-12">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
    <span className="ml-3 text-gray-600">Loading projects...</span>
  </div>
);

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
  const projectsPerPage = 9;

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
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-white">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {selectedDomain} Projects
            </h2>
            <div className="flex items-center gap-4 mt-1">
              <p className="text-gray-600 text-sm">
                {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} found
              </p>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                {dataSource}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors p-2 hover:bg-gray-100 rounded-full"
          >
            <X size={24} />
          </button>
        </div>

        {/* Search and Filters */}
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search projects or technologies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category} {category !== 'All' && `(${projects.filter(p => p.category === category).length})`}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 240px)' }}>
          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <div className="text-center py-12">
              <div className="text-red-500 text-lg mb-2">⚠️ {error}</div>
              <button 
                onClick={() => window.location.reload()} 
                className="text-blue-500 hover:underline"
              >
                Refresh Page
              </button>
            </div>
          ) : currentProjects.length > 0 ? (
            <>
              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {currentProjects.map(project => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="flex items-center px-3 py-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </button>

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
                        className={`px-3 py-2 rounded-md transition-colors ${
                          currentPage === page
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}

                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="flex items-center px-3 py-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">🔍</div>
              <p className="text-gray-500 text-lg mb-2">No projects found matching your criteria.</p>
              <p className="text-gray-400 text-sm">Try adjusting your search terms or category filter.</p>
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
    </div>
  );
};

export default ProjectsPopup;