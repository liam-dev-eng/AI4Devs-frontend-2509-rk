import React from 'react';
import { Card } from 'react-bootstrap';
import { Candidate } from '../../types/position.types';

interface CandidateCardProps {
  candidate: Candidate;
  onDragStart: (candidate: Candidate) => void;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate, onDragStart }) => {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('application/json', JSON.stringify(candidate));
    onDragStart(candidate);
  };

  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    e.currentTarget.style.opacity = '1';
  };

  const displayScore = (score: number): string => {
    return score === 0 ? 'N/A' : score.toFixed(1);
  };

  return (
    <Card 
      className="mb-3 shadow-sm candidate-card"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      style={{ cursor: 'grab', transition: 'opacity 0.2s' }}
      onDragOver={(e) => {
        e.currentTarget.style.opacity = '0.5';
      }}
    >
      <Card.Body>
        <Card.Title style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>
          {candidate.fullName}
        </Card.Title>
        <Card.Text style={{ fontSize: '0.875rem', marginBottom: 0 }}>
          <strong>Score:</strong> {displayScore(candidate.averageScore)}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default CandidateCard;

