import React, { useState, useEffect } from 'react'
import jsPDF from 'jspdf';
import "jspdf-autotable";
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
    Card,
    CardHeader,
    CardBody,
    CardTitle,
    Table,
    Button
} from "reactstrap";
import { fetchFacture } from 'variables/config';
import { setFacEdit } from 'views/Devis/devisSlice';

function ListFacture() {
  const dispatch = useDispatch()
  const navigate = useDispatch()
  const [listFact, setListFact] = useState([]);

  const getFacture = async () => {
    const list = await fetchFacture();
    setListFact(list);
  };

  const handleEdit = (fac) => {
    console.log(fac);  // Vérifie le contenu de `fac`
    
    try {
      dispatch(setFacEdit(fac));  // `fac` doit être un objet
      navigate('/admin/facture/Facform');
    } catch (error) {
      alert("Erreur de dispatch");
      console.error(error);
    }
  };

  const generatePdf = (facture) =>{
    
    const doc = new jsPDF();
  
    // Ajouter le titre de la facture
    doc.text(`Facture numéro: ${facture.id}`, 20, 20);
    doc.text(`Contact: ${facture.contact}`, 20, 30);
    doc.text(`Montant dû: ${facture.doit}`, 20, 40);
  
    // Créer un tableau pour afficher les devis
    const tableColumn = ["ID Devis", "Désignation", "Quantité", "Prix unitaire"];
    const tableRows = [];
  
    // Parcourir les devis de la facture et les ajouter au tableau
    facture.devis.forEach((dev) => {
      const devisData = [
        dev.id,
        dev.designation,
        dev.nbreExple,
        dev.prixUnitaire
      ];
      tableRows.push(devisData);
    });
  
    // Générer le tableau avec autoTable
    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: 50, // Position du début du tableau dans le PDF
    });
  
    
    // Générer le PDF en tant que Blob
    const blobPDF = doc.output('blob');
    
    // Créer un objet URL à partir du Blob et ouvrir dans une nouvelle fenêtre
    const blobURL = URL.createObjectURL(blobPDF);
    window.open(blobURL);
  }

  useEffect(() => {
    getFacture();
  }, []);

  // useEffect(() => {
  //   console.log(listFact);
  // }, [listFact]);

  return (
    <div className="content">
      <Card>
        <CardHeader>
          <Button className="btn-round" color="primary" type="submit">
            Généer une Proforma
          </Button>
          <CardTitle tag="h4">Liste des factures Proforma</CardTitle>
        </CardHeader>
        <CardBody>
          <Table responsive>
            <thead className="text-primary">
              <tr>
                <th>N° Facture</th>
                <th>N° Devis</th>
                <th>Désignation</th>
                <th>Quantité</th>
                <th>Prix Unitaire</th>
                <th>Info Client</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {listFact &&
                listFact.map((fact, factIndex) => (
                  <tr key={factIndex}>
                    <td>{fact.id}</td>
                    <td>
                      {fact.devis &&
                        fact.devis.map((dev, devIndex) => (
                          <p key={devIndex}>{dev.id}</p> // Ajout d'une clé unique pour chaque 'dev'
                        ))}
                    </td>
                    <td>
                      {fact.devis &&
                        fact.devis.map((dev, devIndex) => (
                          <p key={devIndex}>{dev.designation}</p> // Correction de l'affichage de la désignation
                        ))}
                    </td>
                    <td>
                      {fact.devis &&
                        fact.devis.map((dev, devIndex) => (
                          <p key={devIndex}>{dev.nbreExple}</p> // Correction de l'affichage de la désignation
                        ))}
                    </td>
                    <td>
                      {fact.devis &&
                        fact.devis.map((dev, devIndex) => (
                          <p key={devIndex}>{dev.prixUnitaire}</p> // Correction de l'affichage de la désignation
                        ))}
                    </td>
                    <td>{fact.doit} / {fact.contact}</td>
                    <td>{fact.date}</td>
                    <td>
                        <Button color="success" outline size="sm" className="mr-2" onClick={() => handleEdit(fact)} ><i className="bi bi-pencil-square"></i>  Editer</Button>

                        <Button  color="danger" outline size="sm"  ><i className="bi bi-trash3"></i> Supprimer</Button>

                        <Button  color="primary" outline size="sm" className='ml-2' onClick={ () => generatePdf(fact)} ><i className="bi bi-file-earmark-pdf"></i> PDF</Button>
                      </td>
                  </tr>
                ))}
            </tbody>
          </Table>
        </CardBody>
      </Card>
    </div>
  );
}

export default ListFacture;
