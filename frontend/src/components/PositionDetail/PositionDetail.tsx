import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Spinner, Alert, Button } from 'react-bootstrap';
import PositionHeader from './PositionHeader';
import KanbanBoard from './KanbanBoard';
import { getInterviewFlow, getCandidates, updateCandidateStage } from '../../services/positionService';
import { Candidate, InterviewStep } from '../../types/position.types';

interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

const PositionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [positionName, setPositionName] = useState<string>('');
  const [interviewSteps, setInterviewSteps] = useState<InterviewStep[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>({
    isLoading: true,
    error: null
  });
  const [updateError, setUpdateError] = useState<string | null>(null);

  // Fetch data on mount
  useEffect(() => {
    if (!id) {
      setLoadingState({
        isLoading: false,
        error: 'Invalid position ID'
      });
      return;
    }

    fetchPositionData(parseInt(id));
  }, [id]);

  const fetchPositionData = async (positionId: number) => {
    try {
      setLoadingState({ isLoading: true, error: null });
      
      // Fetch interview flow and candidates in parallel
      const [flowData, candidatesData] = await Promise.all([
        getInterviewFlow(positionId),
        getCandidates(positionId)
      ]);

      setPositionName(flowData.positionName);
      setInterviewSteps(flowData.interviewFlow.interviewSteps);
      setCandidates(candidatesData);
      
      setLoadingState({ isLoading: false, error: null });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load position data';
      setLoadingState({ 
        isLoading: false, 
        error: errorMessage
      });
    }
  };

  const handleCandidateDrop = async (candidate: Candidate, newStepId: number) => {
    // Get the new step name for optimistic update
    const newStepName = interviewSteps.find(step => step.id === newStepId)?.name;
    
    if (!newStepName) {
      setUpdateError('Invalid interview step');
      return;
    }

    // Check if the candidate is already in this step
    if (candidate.currentInterviewStep === newStepName) {
      return; // No update needed
    }

    // Store original state for rollback
    const originalCandidates = [...candidates];
    
    // Optimistic update
    setCandidates(prevCandidates => 
      prevCandidates.map(c => 
        c.id === candidate.id 
          ? { ...c, currentInterviewStep: newStepName }
          : c
      )
    );

    try {
      setUpdateError(null);
      
      // Call API to update
      await updateCandidateStage(
        candidate.id,
        candidate.applicationId,
        newStepId
      );
      
    } catch (error) {
      // Rollback on error
      setCandidates(originalCandidates);
      const errorMessage = error instanceof Error ? error.message : 'Failed to update candidate stage';
      setUpdateError(errorMessage);
      
      // Clear error after 5 seconds
      setTimeout(() => setUpdateError(null), 5000);
    }
  };

  const handleRetry = () => {
    if (id) {
      fetchPositionData(parseInt(id));
    }
  };

  // Loading state
  if (loadingState.isLoading) {
    return (
      <Container className="mt-5 text-center">
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-3 text-muted">Loading position details...</p>
      </Container>
    );
  }

  // Error state
  if (loadingState.error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          <Alert.Heading>Error Loading Position</Alert.Heading>
          <p>{loadingState.error}</p>
          <hr />
          <div className="d-flex justify-content-end">
            <Button variant="outline-danger" onClick={handleRetry}>
              Retry
            </Button>
          </div>
        </Alert>
      </Container>
    );
  }

  return (
    <div className="position-detail-page">
      <PositionHeader positionName={positionName} />
      
      <Container fluid className="mt-4">
        {updateError && (
          <Alert 
            variant="warning" 
            dismissible 
            onClose={() => setUpdateError(null)}
            className="mb-3"
          >
            <strong>Update Error:</strong> {updateError}
          </Alert>
        )}

        {candidates.length === 0 ? (
          <Alert variant="info">
            No candidates found for this position.
          </Alert>
        ) : (
          <KanbanBoard
            interviewSteps={interviewSteps}
            candidates={candidates}
            onCandidateDrop={handleCandidateDrop}
          />
        )}
      </Container>
    </div>
  );
};

export default PositionDetail;

