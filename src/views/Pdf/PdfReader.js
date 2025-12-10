import React, { useState } from 'react';
import { Document, Page } from 'react-pdf'; // Utiliser react-pdf
import { Container, Row, Col, Button } from 'reactstrap';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css'; // Assurez-vous d'importer ce fichier CSS

const PdfReader = ({ fileUrl }) => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const goToPrevPage = () => {
    setPageNumber((prevPage) => Math.max(prevPage - 1, 1));
  };

  const goToNextPage = () => {
    setPageNumber((prevPage) => Math.min(prevPage + 1, numPages));
  };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={8}>
          <Document file={fileUrl} onLoadSuccess={onDocumentLoadSuccess}>
            <Page pageNumber={pageNumber} />
          </Document>
          <p className="text-center">
            Page {pageNumber} sur {numPages}
          </p>
        </Col>
      </Row>
      <Row className="text-center">
        <Col>
          <Button color="primary" onClick={goToPrevPage} disabled={pageNumber <= 1}>
            Page précédente
          </Button>
        </Col>
        <Col>
          <Button color="primary" onClick={goToNextPage} disabled={pageNumber >= numPages}>
            Page suivante
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default PdfReader;
