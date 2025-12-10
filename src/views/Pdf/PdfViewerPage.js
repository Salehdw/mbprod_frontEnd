import React, { useEffect, useState } from 'react';
import { pdf } from '@react-pdf/renderer';
import PdfReader from './PdfReader';
import DossierPdf from 'views/Production/DossierPdf';
const PdfViewerPage = ({ selectedFact }) => {
  const [fileUrl, setFileUrl] = useState(null);

  useEffect(() => {
    const generatePdf = async () => {
      const doc = <DossierPdf selectedFact={selectedFact} />;
      const asPdf = pdf(doc);
      const blob = await asPdf.toBlob();
      setFileUrl(URL.createObjectURL(blob)); // Crée une URL pour le blob
    };

    if (selectedFact) {
      generatePdf();
    }
  }, [selectedFact]);

  if (!fileUrl) {
    return <div>Chargement du PDF...</div>;
  }

  return (
    <div className='content'>
      <h2>Visualisation du PDF</h2>
      <PdfReader fileUrl={fileUrl} />
    </div>
  );
};

export default PdfViewerPage;
