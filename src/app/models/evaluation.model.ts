export interface EvaluationRequest {
  projectId: number;
  score: number;
  comment: string;
}

export interface LeaderboardEntry {
  teamName: string;
  projectTitle: string;
  averageScore: number;
  numberOfEvaluations: number;
}
