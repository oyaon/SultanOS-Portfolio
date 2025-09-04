// This service provides the base data for projects.
// The AI flow uses this as a data source to generate enhanced descriptions.

export type Project = {
  title: string;
  description: string;
  tech: string;
  links: string[];
};

const projects: Record<string, Project> = {
  canteen_system: {
    title: 'Lemon Lime Canteen Management System',
    description: 'A full-stack web application to manage orders, inventory, and payments, featuring real-time order tracking and a secure backend.',
    tech: 'PHP, JavaScript, MySQL, CSS',
    links: ['https://github.com/oyaon/canteen_system', '#'],
  },
  library_management: {
    title: 'Library Management System',
    description: 'A system to manage book borrowing, returns, and cataloging for a library.',
    tech: 'PHP, MySQL, JavaScript',
    links: ['https://github.com/oyaon/library_management', '#'],
  },
  dengue_forecast: {
    title: 'Dengue Outbreak Forecasting',
    description: 'A machine learning model to predict dengue fever outbreaks based on environmental and epidemiological data.',
    tech: 'Python, TensorFlow, Scikit-learn',
    links: ['https://github.com/oyaon/dengue_forecast', '#'],
  },
};

/**
 * Fetches project details by project name.
 * @param projectName The machine-readable name of the project.
 * @returns A promise that resolves to the project details or null if not found.
 */
export async function fetchProjectDetails(projectName: string): Promise<Project | null> {
  // Simulate network delay to mimic a real API call.
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const project = projects[projectName.toLowerCase()];
  
  if (project) {
    return project;
  }
  return null;
}
