import React,{useEffect, useState} from 'react'
import { Button, Card,CardHeader, CardBody, CardTitle, FormGroup, Form, Input, Row, Col, Table} from "reactstrap";
import { useNavigate } from 'react-router-dom';

import { fetchFacture } from 'variables/config';

function DossierForm() {

    const [listFacts, setListFacts] = useState([])
    const [selectedFact, setSelectedFact] = useState({})
    const navigate = useNavigate()

    const today = new Date();
    // const formattedDate = today.toLocaleDateString()
    const formattedDate = today.toISOString().split('T')[0];

    useEffect(() => {
      const getFact = async ()=>{
        const facts = await fetchFacture();
        setListFacts(facts)
      }
      getFact();
    }, [])

    const handleChange = (e) =>{
        const value = e.target.value;
        const selectedFacts = listFacts.find(fac =>fac.id === parseInt(value))
        setSelectedFact(selectedFacts)
        console.log(selectedFacts)
    }

    const renderTableRow = (label, value) => {
        return value ? (
          <tr key={label}>
            <th>{label}</th>
            <td>{value}</td>
          </tr>
        ) : null;
      };

      const handleSave = () => {
        navigate('/admin/pdf/reader', { state: { selectedFact } });
      };
    
  return (
    <div className='content'>
        <Card className="card-user">
              <CardHeader>
                <CardTitle tag="h3">Dossier de Production</CardTitle>
              </CardHeader>
              <CardBody>
                <Form >
                        <h4>N° de Facture</h4>
                      <FormGroup>
                        <Input
                          placeholder="N° de facture"
                          type="text"
                          required   
                          mx = '7'  
                          onChange={(e)=>handleChange(e)}                   
                        />
                      </FormGroup>
                </Form>
                {
                  selectedFact ? (
                    <>
                      {
                        selectedFact.devis && selectedFact.devis.map((dev, index) => (
                          <div key={index}>
                              <h5>Description Technique</h5>
                              <div className="card-header">
                                <h6 className="mb-3 text-capitalize" >N° Devis: {dev.id}</h6>
                                <h6 className="mb-3 text-capitalize">Désignation du devis : {dev.designation}</h6>
                                <h6 className="mb-3 text-capitalize">Type de produit: {dev.produit.designation}</h6>
                                <h6 className="mb-3 text-capitalize">Quantité : {dev.nbreExple} exemplaire(s)</h6>
                                <h6 className="mb-3 text-capitalize">Liasse: {dev.liasse? ("Oui"):("Non")}</h6>
                                <h6 className="mb-3 text-capitalize">Recto-Verso: {dev.rectoVerso? ("Oui"):("Non")}</h6>
                              </div>
                           {/* Tableau pour les documentParts du devis */}
                          {
                            dev.documentParts && dev.documentParts.map((doc, dx)=>(
                              <>
                                <Table responsive bordered >
                                  <thead>
                                    <tr className="text-info">
                                      <th>Document Parts</th>
                                      <th>Format Fini</th>
                                      <th>Colorimétrie</th>
                                      <th>Nombre de page</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    
                                        <tr key={dx}>
                                          <td>{doc.type}</td>
                                          <td>{doc.format}</td>
                                          <td>{doc.colorimetrie}</td>
                                          <td>{doc.nbrePage}</td>
                                        </tr>
                                  </tbody>
                                </Table>
                                <h5>Taches</h5>
                                <Table responsive bordered>
                                  <thead>
                                    <tr className="text-info">
                                      <th>Type de Tâche</th>
                                      <th>Catégorie de Tâche</th>
                                      <th>Nombre d'heurre d'exécution</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {
                                      doc.taches && doc.taches.map((tch, idx)=>(
                                        <tr key={idx}>
                                          <td>{tch.type}</td>
                                          <td>{tch.categorie}</td>
                                          <td>{tch.heure} heure(s)</td>
                                        </tr>
                                      ))
                                    }
                                  </tbody>
                                </Table>
                              </>
                            ))
                          }
                            
                            <h5>Papier</h5>
                            <Table responsive bordered>
                              <thead>
                                <tr className="text-info">
                                  <th>Type du Papier</th>
                                  <th>Grammage du Papier</th>
                                  <th>Couleur</th>
                                </tr>
                              </thead>
                              <tbody>
                                {
                                    dev.papier && (
                                      <tr key={dev.papier.id}>
                                        <td>{dev.papier.typePapier.type}</td> 
                                        <td>{dev.papier.grammage.gramme}</td>
                                        <td>{dev.papier.couleur.nom}</td>
                                      </tr>
                                    )
                                }
                              </tbody>
                            </Table>

                          </div>
                        ))
                      }

                    </>
                  ) : (
                    <p>La facture n'existe pas</p>
                  )
                }
                <Form>
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <label><h6>Date d'ouverture</h6></label>
                        <Input type='date'  readOnly defaultValue={formattedDate}/>
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <label><h6>commercial</h6></label>
                        <Input type='text' required defaultValue={"Agent commercial"} readOnly/>
                      </FormGroup>
                    </Col>
                  </Row>
                  <Button color="success" onClick={handleSave}>Rechercher</Button>
                </Form>
              </CardBody>
            </Card>
    </div>
  )
}

export default DossierForm