import { Row, Col, Badge } from 'react-bootstrap';
import educations from '@/content/data/education.json';

export default function Education() {
    return (
        <div className="mt-5">
            <h1 className="mb-3" id="education">
                Education
            </h1>
            {
                educations.filter(edu => edu.show_on_website !== false).map((education, index) => (
                    <EducationTile education={education} key={index} />
                ))
            }
        </div>
    );
}

function EducationTile({ education }) {
    return (
        <Row className="mb-3 p-3 experience mx-0">
            <Col>
                <Row className="align-items-start g-2">
                    <Col xs={12} md={8}>
                        <h5 className="mb-1">{education.university}</h5>
                    </Col>
                    <Col xs={12} md={4} className="d-flex justify-content-md-end">
                        <h5 className="mb-1">
                            <Badge bg="secondary">
                                {education.degree}
                            </Badge>
                        </h5>
                    </Col>
                </Row>
                <Row className="align-items-center">
                    <Col xs={12} md={8}>
                        <i className="text-secondary">
                            {education.major}
                        </i>
                    </Col>
                    <Col xs={12} md={4} className="d-flex justify-content-md-end">
                        <b className="small text-muted">
                            {education.end ? `${education.start} – ${education.end}` : education.start}
                        </b>
                    </Col>
                </Row>
                {(education.gpa || education.description) && (
                    <ul className="mt-2 mb-0">
                        {education.gpa && (
                            <li>
                                <b><u>GPA</u></b>: {education.gpa}
                            </li>
                        )}
                        {education.description && (
                            <li>{education.description}</li>
                        )}
                    </ul>
                )}
            </Col>
        </Row>
    );
}
