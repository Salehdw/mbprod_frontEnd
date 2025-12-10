import React, { useEffect, useState } from 'react'
import { Button,Card,CardHeader,CardBody,CardTitle,FormGroup,Form,Input,Row,Col,Table, UncontrolledAlert } from "reactstrap";
import { createGrammage, fetchGrammages } from 'variables/config';

function Grammage() {
    const [grammage, setGrammage] = useState("");
    const [error, setError] = useState("");
    const [listGrammage, setListGrammage] = useState([])

    useEffect(()=>{
        getGrammage();
    },[])

    const handleGrammage = async(e) =>{
        e.preventDefault();
        try{
            await createGrammage(grammage);
            setGrammage("");
            setError("")
        } catch(err){
            setError("Erreur lors de la création du grammage")
        }
    }
    const getGrammage = async() =>{
        const data = await fetchGrammages();
        setListGrammage(data)
    }
  return (
    <div className='content'>
       {error && <UncontrolledAlert color="danger">{error}</UncontrolledAlert>}
       <Card className="card-user">
              <CardHeader>
                <CardTitle tag="h3">Ajouter un grammage</CardTitle>
              </CardHeader>
              <CardBody>
                <Form onSubmit={handleGrammage}>
                  <Row>
                    <Col className="pr-1" md="6">
                      <FormGroup>
                        <label>grammage</label>
                        <Input
                          type="text"
                          required
                          value={grammage}
                          name='type'
                          placeholder='Saisir un type'
                          onChange={e => setGrammage(e.target.value)}
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Button color="success">Enregistrer</Button>
                </Form>
              </CardBody>
            </Card>
            <Card className="card-user">
              <CardHeader>
                <CardTitle tag="h3">Liste de grammage</CardTitle>
              </CardHeader>
              <CardBody>
              <Table responsive>
                  <thead className="text-primary">
                    <tr>
                      <th>ID</th>
                      <th>Grammage</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                  {
                    listGrammage.map((gramme, index) => (
                    <tr key={index+1}>
                        <td>{gramme.id}</td>
                      <td>{gramme.gramme}</td>
                      <td>
                        <Button color="danger" outline size="sm" className="mr-2"  > Editer</Button>

                        <Button  color="success" outline size="sm" >Supprimer</Button>
                      </td>
                    </tr>
                    ))
                  }
                   
                  </tbody>
                </Table>
              </CardBody>
            </Card>
    </div>
  )
}

export default Grammage