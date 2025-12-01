import React, { useMemo } from 'react';
import KanbanColumn from './KanbanColumn';
import { Candidate, InterviewStep } from '../../types/position.types';

interface KanbanBoardProps {
  interviewSteps: InterviewStep[];
  candidates: Candidate[];
  onCandidateDrop: (candidate: Candidate, newStepId: number) => Promise<void>;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ 
  interviewSteps, 
  candidates,
  onCandidateDrop 
}) => {
  // Sort interview steps by orderIndex
  const sortedSteps = useMemo(() => {
    return [...interviewSteps].sort((a, b) => a.orderIndex - b.orderIndex);
  }, [interviewSteps]);

  // Group candidates by their current interview step
  const candidatesByStep = useMemo(() => {
    const grouped: { [stepName: string]: Candidate[] } = {};
    
    sortedSteps.forEach(step => {
      grouped[step.name] = [];
    });

    candidates.forEach(candidate => {
      if (grouped[candidate.currentInterviewStep]) {
        grouped[candidate.currentInterviewStep].push(candidate);
      }
    });

    return grouped;
  }, [candidates, sortedSteps]);

  const handleDragStart = (candidate: Candidate) => {
    // Track dragging state if needed in the future
  };

  const handleDrop = async (candidate: Candidate, newStepId: number) => {
    try {
      await onCandidateDrop(candidate, newStepId);
    } catch (error) {
      console.error('Error dropping candidate:', error);
    }
  };

  return (
    <div 
      className="kanban-board-container"
      style={{
        display: 'flex',
        overflowX: 'auto',
        padding: '1rem 0',
        gap: '1rem'
      }}
    >
      {sortedSteps.map((step) => (
        <KanbanColumn
          key={step.id}
          step={step}
          candidates={candidatesByStep[step.name] || []}
          onDrop={handleDrop}
          onDragStart={handleDragStart}
        />
      ))}
    </div>
  );
};

export default KanbanBoard;

