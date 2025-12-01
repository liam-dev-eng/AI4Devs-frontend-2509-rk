import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { ArrowLeft } from 'react-bootstrap-icons';
import { useNavigate } from 'react-router-dom';

interface PositionHeaderProps {
  positionName: string;
}

const PositionHeader: React.FC<PositionHeaderProps> = ({ positionName }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/positions');
  };

  return (
    <Container fluid className="py-3 border-bottom bg-light">
      <Row className="align-items-center">
        <Col xs="auto">
          <button 
            onClick={handleBack}
            className="btn btn-link text-decoration-none p-0"
            style={{ fontSize: '1.5rem', color: '#333' }}
            aria-label="Go back to positions"
          >
            <ArrowLeft />
          </button>
        </Col>
        <Col>
          <h2 className="mb-0">{positionName}</h2>
        </Col>
      </Row>
    </Container>
  );
};

export default PositionHeader;

