import React, { useEffect, useState } from 'react'
import { Button,Card,CardHeader,CardBody,CardTitle,FormGroup,Form,Input,Row,Col,Table, UncontrolledAlert } from "reactstrap";
import axios from 'axios';
import { fetchTypes } from 'variables/config';

function TypePapier (){

  const [papier, setPapier] = useState({
    designation : "",
    grammage : "",
    format: "",
    prixRame: "",
    quantiteParRame:""
  })
  const [listPapier, setListPapier]  = useState([])
  const [error, setError] = useState("")
  const [typePapier, setTypePapier] = useState("")
  const [typeGram, setTypeGram] = useState([])
  const [listGrammage, setListGrammage] = useState([])
  const  {designation, grammage, format, prixRame, quantiteParRame} = papier
  const [listType, setListType] = useState([]);

  useEffect(()=>{
    //getPapier();
    getGrammage();
    getTypePapier()
  }, [])

const handleGrammage = (e) =>{
  e.preventDefault()
  const value = Array.from(
    e.target.selectedOptions,
    option => parseInt(option.value)
);
  setTypeGram(value)
}
  const getGrammage = async() =>{
    try{
      const response = await axios.get("http://localhost:8080/api/listGrammage")
      setListGrammage(response.data)
      setError(null);
      //console.log(response.data)

    }catch (err){

    }
  } 

  const getTypePapier = async() =>{
    try{
      const response = await fetchTypes();
      setListType(response)
      setError(null)
      console.log(response)
      //98 48 36 91
    }catch(err){
      setError("Erreur de recuperation de la liste des types")
    }
  }

  const handleType = (e) =>{
    e.preventDefault()
    const typeDePapierDto = {
      nom: typePapier,
      grammageIds: typeGram
    };
      console.log(typeDePapierDto)
      axios.post("http://localhost:8080/api/createType",typeDePapierDto)
      .then(response => {
        console.log('Type ajouté avec succès:', response.data);
        getTypePapier()
        //setListType([...listType, response.data]);
        setTypePapier("");
        setTypeGram([])
      })
      .catch(error => {
        console.error('Erreur lors de la mise à jour:', error);
      });

  }
  const handleEdit = (paper) =>{
    setPapier({
     id : paper.id,
     designation : paper.designation,
     grammage : paper.grammage,
     format : paper.format,
     prixRame : paper.prixRame,
     quantiteParRame : paper.quantiteParRame,
     quantiteStock : paper.quantiteStock
    })
    console.log(paper)
  }

  const handleDelete = async (id) =>{
    await axios.delete(`http://localhost:8080/api/papier/${id}`)
      .then(response =>{
        setListPapier(listPapier.filter(papier => papier.id !== id));
            console.log('type de papier supprimé avec succès');
      })
      .catch(error => {
        console.error('Erreur:', error);
      });
  }
  return (
    <div className='content'>
       {error && <UncontrolledAlert color="danger">{error}</UncontrolledAlert>}
       <Card className="card-user">
              <CardHeader>
                <CardTitle tag="h3">Ajouter un type de papier</CardTitle>
              </CardHeader>
              <CardBody>
                <Form onSubmit={handleType}>
                  <Row>
                    <Col className="pr-1" md="6">
                      <FormGroup>
                        <label>Type de papier</label>
                        <Input
                          type="text"
                          required
                          value={typePapier}
                          name='type'
                          placeholder='Saisir un type'
                          onChange={e => setTypePapier(e.target.value)}
                        />
                      </FormGroup>
                    </Col>
                    <Col className="pl-1" md="6">
                    <FormGroup>
                        <label>Grammage</label>
                        <Input
                          type="select"
                          required
                          value={typeGram}
                          name='typeGram'
                          multiple={true} 
                          onChange={(e) =>handleGrammage(e)}
                        >
                          <option value={""}>--- Selectionnez une quantité ---</option>
                          {
                            listGrammage.map((gramme) =>(
                              <option key={gramme.id} value={gramme.id}>{gramme.gramme}</option>
                            ))
                          }
                          
                        </Input>
                      </FormGroup>
                    </Col>
                  </Row>
                  <Button color="success">Enregistrer</Button>
                </Form>
              </CardBody>
            </Card>

      {/**/}

            {/* Liste de papier */}
             <Card className="card-user">
              <CardHeader>
                <CardTitle tag="h3">Liste de type papier</CardTitle>
              </CardHeader>
              <CardBody>
              <Table responsive>
                  <thead className="text-primary">
                    <tr>
                      <th>ID</th>
                      <th>Type du papier </th>
                      <th>Grammage</th>
                    </tr>
                  </thead>
                  <tbody>
                  {
                    listType.map((type, index) => (
                    <tr key={index+1}>
                      <td>{type.id}</td>
                      <td>{type.type}</td>
                      <td>
                      <ul>
                       {
                        type.grammages && type.grammages.map(grammage => (
                            <li key={grammage.id}>{grammage.gramme}</li>
                          ))
                        } 
                    </ul>
                      </td>
                    
                      <td>
                        <Button color="danger" outline size="sm" className="mr-2"  onClick={() => handleEdit(typePapier)}> Editer</Button>

                        <Button  color="success" outline size="sm" onClick={() => handleDelete(typePapier)}>Supprimer</Button>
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

export default TypePapier