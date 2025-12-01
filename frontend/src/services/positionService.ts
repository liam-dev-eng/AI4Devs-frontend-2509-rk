import { PositionInterviewFlow, Candidate, UpdateStageRequest, Position } from '../types/position.types';

const API_BASE_URL = 'http://localhost:3010';

export const getInterviewFlow = async (positionId: number): Promise<PositionInterviewFlow> => {
  const response = await fetch(`${API_BASE_URL}/position/${positionId}/interviewflow`);
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Position not found');
    }
    throw new Error('Failed to fetch interview flow');
  }
  
  const data = await response.json();
  return data;
};

export const getCandidates = async (positionId: number): Promise<Candidate[]> => {
  const response = await fetch(`${API_BASE_URL}/position/${positionId}/candidates`);
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Position not found');
    }
    throw new Error('Failed to fetch candidates');
  }
  
  const data = await response.json();
  return data;
};

export const updateCandidateStage = async (
  candidateId: number,
  applicationId: number,
  newStepId: number
): Promise<any> => {
  const requestBody: UpdateStageRequest = {
    applicationId,
    currentInterviewStep: newStepId
  };
  
  const response = await fetch(`${API_BASE_URL}/candidates/${candidateId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody)
  });
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Candidate or application not found');
    }
    throw new Error('Failed to update candidate stage');
  }
  
  const data = await response.json();
  return data;
};

export const getPositions = async (): Promise<Position[]> => {
  const response = await fetch(`${API_BASE_URL}/position`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch positions');
  }
  
  const data = await response.json();
  return data;
};

