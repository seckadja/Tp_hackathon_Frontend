export interface ProjectRequest {
  title: string;
  description: string;
  githubLink?: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  githubLink: string;
  team: {
    id: number;
    name: string;
  };
  fileName?: string;
}
