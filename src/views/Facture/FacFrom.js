import React, {useEffect, useState} from 'react'
import { Button, Card,CardHeader, CardBody, CardTitle, FormGroup, Form, Input, Row, Col, Table} from "reactstrap";
import { useSelector } from 'react-redux';
import { createOrUpdateFacture } from 'variables/config';
import { useNavigate } from 'react-router-dom';

function FacFrom() {

  const devisFacture = useSelector((state) => state.devis.fac);
  const navigate = useNavigate();

  const [doit, setDoit] = useState("");
  const [contact, setContact] = useState("");
  const [dateFac, setDateFac] = useState("");
  const [devisIds, setDevisIds] = useState([]);

  useEffect(() => {
    //console.log(devisFacture);
    const ids =[...new Set(devisFacture.map(d  => d.id))]
    console.log(ids)
    if(ids){
      setDevisIds(ids)
    }
    
  }, [devisFacture])
  

  const handleFactureCreate = async(e) =>{
    e.preventDefault()
    const factureDto ={
      doit : doit,
      contact: contact,
      date: dateFac,
      devisId: devisIds
    }
    
      const response = await createOrUpdateFacture(factureDto)
        setContact("");
        setDoit("");
        setDateFac("")
        navigate('/admin/facture')
  }

  return (
    <div className="content">
        <Card className="card-user">
              <CardHeader>
                <CardTitle tag="h3">Facture Proforma</CardTitle>
              </CardHeader>
              <CardBody>
              <Table responsive>
                  <thead className="text-primary">
                    <tr>
                      <th>N° du devis</th>
                      <th>Désignation</th>
                      <th>Quantité</th>
                      <th>Prix Unitaire HT</th>
                      <th>Prix Unitaire TTC</th>
                      <th>Total HT</th>
                      <th>Total TTC</th>
                    </tr>
                  </thead>
                  <tbody>
                  {devisFacture.length > 0 ? (
                    <>
                      {devisFacture.map((devis, index) => (
                        <tr key={index}>
                          <td>{devis.id}</td> 
                          <td>{devis.designation}</td> 
                          <td>{devis.nbreExple}</td>
                          <td>{parseFloat(devis.prixUnitaire).toFixed(2)} XOF</td> 
                          <td>{(parseFloat(devis.prixUnitaire)* 1.19).toFixed(2)} XOF</td> 
                          <td>{(parseFloat(devis.prixUnitaire)*parseFloat(devis.nbreExple)).toFixed(2)} XOF</td> 
                          <td>{(parseFloat(devis.prixUnitaire)*1.19*parseFloat(devis.nbreExple)).toFixed(2)} XOF</td> 
                          </tr>
                      ))}
                    </>
                  ) : (
                    <p>Aucun devis sélectionné pour la facture</p>
                )}
                  </tbody>
                </Table>
                <Form onSubmit={handleFactureCreate} >
                  <Row>
                    <Col className="pr-1" md="4">
                      <FormGroup>
                        <label>Doit</label>
                        <Input
                          placeholder="doit"
                          type="text"
                          required
                          onChange={(e)=>setDoit(e.target.value)}
                          
                        />
                      </FormGroup>
                    </Col>
                    <Col className="px-1" md="4">
                      <FormGroup>
                        <label htmlFor="">Date</label>
                        <Input
                          placeholder="date"
                          type="date"
                          required
                          onChange={(e)=>setDateFac(e.target.value)}
                          
                        />
                      </FormGroup>
                    </Col>
                     <Col className="pl-1" md="4">
                      <FormGroup>
                        <label htmlFor="">Contact</label>
                        <Input
                          placeholder="contact"
                          type="text"
                          required
                          onChange={(e)=>setContact(e.target.value)}
                          
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Button color="success">Enregistrer</Button>
                 
                </Form>
              </CardBody>
            </Card>
    </div>
  )
}

export default FacFrom
