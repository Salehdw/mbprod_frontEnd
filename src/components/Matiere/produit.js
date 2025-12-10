import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Button,Card,CardHeader,CardBody,CardTitle,FormGroup,Form,Input,Row,Col,Table, UncontrolledAlert } from "reactstrap";


function Produit() {

  const [produit, setProduit] = useState({
    designation : "",
    description: ""
  })
  
  const [listProd, setListProd] = useState([]);
  const [error, setError] = useState("")

  useEffect(()=>{
    getProduits();
  }, [])

  const {designation, description} = produit;

  const handleChange = (e) =>{
    setProduit({...produit, [e.target.name]: e.target.value})
  }

// poster les data
  const handleSubmit = async (e) =>{
    e.preventDefault();
    if(produit.id){
      await axios.put(`http://localhost:8080/api/produit/${produit.id}`, produit)
        .then(response => {
          console.log('Produit mis à jour avec succès:', response.data);
          setListProd(listProd.map(prod => (prod.id === produit.id ? produit : prod)));
          setProduit({designation: "", description: "" });
        })
        .catch(error => {
          console.error('Erreur lors de la mise à jour:', error);
        });

    }else{
      await axios.post("http://localhost:8080/api/produit",produit)
      .then(response => {
        console.log(response.data);
        setListProd([...listProd, response.data]);
        setProduit({ designation: "", description: "" });
        console.log('produit ajouté avec succés');
        })
        .catch(error => {
            console.error('ERREUR:', error);
        });

    }
    console.log(produit)
  }
//liste de produits
  const getProduits = async() =>{
    try {
      const response = await axios.get("http://localhost:8080/api/ListProduit");
      setListProd(response.data);
      setError(null); // Reset the error state if the request is successful
      console.log(response.data);
    } catch (err) {
      setError('Le serveur est inactif, veuillez réessayer plus tard.');
  }
}
//Update
const handleEdit = (prod) =>{
  console.log(prod.designation)
  setProduit({
    id: prod.id,
    designation: prod.designation,
    description: prod.description
  })
}
//supprimer un produit
const handleDelete = async(id) =>{
  await axios.delete(`http://localhost:8080/api/produit/${id}`)
  .then(response =>{
    setListProd(listProd.filter(produit => produit.id !== id));
        console.log('Produit supprimé avec succès');
  })
  .catch(error => {
    console.error('Erreur:', error);
  });
}
  return (
    <div className="content">
       {error && <UncontrolledAlert color="danger">{error}</UncontrolledAlert>}
        <Card className="card-user">
              <CardHeader>
                <CardTitle tag="h3">Créer un produit</CardTitle>
              </CardHeader>
              <CardBody>
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col className="pr-1" md="6">
                      <FormGroup>
                        <label>Designation du Produit</label>
                        <Input
                          placeholder="Nom du Produit"
                          type="text"
                          required
                          value={designation}
                          name='designation'
                          onChange={(e) =>handleChange(e)}
                        />
                      </FormGroup>
                    </Col>
                    <Col className="pl-1" md="6">
                      <FormGroup>
                        <label > Description </label>
                        <Input
                          placeholder="Detail"
                          type="text"
                          required
                          value={description}
                          name='description'
                          onChange={(e) =>handleChange(e)}
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Button color="success">Enregistrer</Button>
                </Form>
              </CardBody>
            </Card>

            {/* Liste de produit */}
            <Card className="card-user">
              <CardHeader>
                <CardTitle tag="h3">Liste de produit</CardTitle>
              </CardHeader>
              <CardBody>
              <Table responsive>
                  <thead className="text-primary">
                    <tr>
                      <th>ID</th>
                      <th>Désignation</th>
                      <th>Description</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                  {
                    listProd.map((produit, index) => (
                    <tr key={index+1}>
                      <td>{produit.id}</td>
                      <td>{produit.designation}</td>
                      <td>{produit.description}</td>
                      <td>
                        <Button color="danger" outline size="sm" className="mr-2"  onClick={() => handleEdit(produit)}> Editer</Button>

                        <Button  color="success" outline size="sm" onClick={() => handleDelete(produit.id)}>Supprimer</Button>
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

export default Produit