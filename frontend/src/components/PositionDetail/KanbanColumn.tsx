import React, { useState } from 'react';
import { Card } from 'react-bootstrap';
import CandidateCard from './CandidateCard';
import { Candidate, InterviewStep } from '../../types/position.types';

interface KanbanColumnProps {
  step: InterviewStep;
  candidates: Candidate[];
  onDrop: (candidate: Candidate, newStepId: number) => void;
  onDragStart: (candidate: Candidate) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ 
  step, 
  candidates, 
  onDrop,
  onDragStart 
}) => {
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDraggingOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(false);
    
    try {
      const candidateData = e.dataTransfer.getData('application/json');
      if (candidateData) {
        const candidate: Candidate = JSON.parse(candidateData);
        onDrop(candidate, step.id);
      }
    } catch (error) {
      console.error('Error handling drop:', error);
    }
  };

  return (
    <div 
      className="kanban-column"
      style={{ 
        minWidth: '280px', 
        flex: '0 0 280px',
        margin: '0 0.5rem'
      }}
    >
      <Card 
        className={`h-100 ${isDraggingOver ? 'border-primary' : ''}`}
        style={{
          borderWidth: isDraggingOver ? '2px' : '1px',
          transition: 'border 0.2s',
          backgroundColor: isDraggingOver ? '#f0f8ff' : 'white'
        }}
      >
        <Card.Header 
          className="bg-primary text-white text-center"
          style={{ fontWeight: 'bold' }}
        >
          {step.name}
        </Card.Header>
        <Card.Body 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          style={{ 
            minHeight: '200px',
            maxHeight: '70vh',
            overflowY: 'auto'
          }}
        >
          {candidates.length === 0 ? (
            <div className="text-muted text-center py-3">
              <small>No candidates</small>
            </div>
          ) : (
            candidates.map((candidate) => (
              <CandidateCard 
                key={candidate.id} 
                candidate={candidate}
                onDragStart={onDragStart}
              />
            ))
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default KanbanColumn;

