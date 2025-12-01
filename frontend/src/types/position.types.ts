export interface InterviewStep {
  id: number;
  interviewFlowId: number;
  interviewTypeId: number;
  name: string;
  orderIndex: number;
}

export interface InterviewFlow {
  id: number;
  description: string;
  interviewSteps: InterviewStep[];
}

export interface PositionInterviewFlow {
  positionName: string;
  interviewFlow: InterviewFlow;
}

export interface Candidate {
  id: number;
  applicationId: number;
  fullName: string;
  currentInterviewStep: string;
  averageScore: number;
}

export interface UpdateStageRequest {
  applicationId: number;
  currentInterviewStep: number;
}

export interface Position {
  id: number;
  title: string;
  status: string;
  isVisible: boolean;
  location?: string;
  description?: string;
  companyId: number;
  interviewFlowId?: number;
  jobDescriptionId?: number;
}

