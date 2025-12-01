import React, { useEffect, useState } from 'react';
import { Card, Container, Row, Col, Form, Button, Spinner, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { getPositions } from '../services/positionService';
import { Position } from '../types/position.types';

const Positions: React.FC = () => {
    const [positions, setPositions] = useState<Position[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchPositions();
    }, []);

    const fetchPositions = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getPositions();
            setPositions(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error loading positions');
        } finally {
            setLoading(false);
        }
    };

    const handleViewProcess = (positionId: number) => {
        navigate(`/position/${positionId}`);
    };

    const getStatusBadgeClass = (status: string) => {
        switch (status.toLowerCase()) {
            case 'open':
            case 'abierto':
                return 'bg-success';
            case 'closed':
            case 'cerrado':
                return 'bg-danger';
            case 'draft':
            case 'borrador':
                return 'bg-secondary';
            default:
                return 'bg-warning';
        }
    };

    if (loading) {
        return (
            <Container className="mt-5 text-center">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="mt-5">
                <Alert variant="danger">
                    <Alert.Heading>Error</Alert.Heading>
                    <p>{error}</p>
                    <Button variant="outline-danger" onClick={fetchPositions}>
                        Retry
                    </Button>
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="mt-5">
            <h2 className="text-center mb-4">Posiciones</h2>
            <Row>
                {positions.length === 0 ? (
                    <Col>
                        <Alert variant="info">No positions found</Alert>
                    </Col>
                ) : (
                    positions.map((position) => (
                        <Col md={4} key={position.id} className="mb-4">
                            <Card className="shadow-sm h-100">
                                <Card.Body className="d-flex flex-column">
                                    <Card.Title>{position.title}</Card.Title>
                                    <Card.Text className="flex-grow-1">
                                        {position.description && (
                                            <>
                                                <strong>Description:</strong> {position.description}<br />
                                            </>
                                        )}
                                        {position.location && (
                                            <>
                                                <strong>Location:</strong> {position.location}<br />
                                            </>
                                        )}
                                    </Card.Text>
                                    <span className={`badge ${getStatusBadgeClass(position.status)} text-white mb-3`}>
                                        {position.status}
                                    </span>
                                    <div className="d-flex justify-content-between mt-auto">
                                        <Button 
                                            variant="primary"
                                            onClick={() => handleViewProcess(position.id)}
                                        >
                                            Ver proceso
                                        </Button>
                                        <Button variant="secondary">Editar</Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                )}
            </Row>
        </Container>
    );
};

export default Positions;