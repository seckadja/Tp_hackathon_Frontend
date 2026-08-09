export interface TeamRequest {
  name: string;
}

export interface Team {
  id: number;
  name: string;
  createdBy: {
    id: number;
    username: string;
  };
}

export interface TeamResponse {
  id: number;
  name: string;
  createdBy: string;
  members: string[];
}
