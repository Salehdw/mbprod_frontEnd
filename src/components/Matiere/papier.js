import React,{useEffect, useState} from 'react'
import { Button,Card,CardHeader,CardBody,CardTitle,FormGroup,Form,Input,Row,Col,Table, UncontrolledAlert, Alert } from "reactstrap";
import { fetchPapier } from 'variables/config';
import { fetchCouleur, fetchTypes, getGrammageByType, createOrUpdatePapier, deletePaper } from 'variables/config';


function Papier() {

  const [error, setError] = useState("")
  const [listCouleur, setListCouleur] = useState([])
  const [listType, setListType] = useState([])
  const [listGrammage, setListGrammage] = useState([])
  const [selectedType, setSelectedType] = useState([])
  const [listPapier, setListPapier] = useState([])
  const [quantiteParRame, setQuantiteParRame] = useState("")
  const [prixRame, setPrixRame] = useState("");
  const [formatRame, setFormatRame] = useState("")
  const [grammageId, setGrammageId] = useState("")
  const [couleurId, setCouleurId] = useState("")
  const [idPaper, setIdPaper] = useState();
  const [success, setSuccess] = useState("")
  const [visible, setVisible] = useState(false)


  useEffect(()=>{
    getCouleur();
    getType();
    getPapier();
  },[])

  useEffect(() =>{
    getByType(selectedType.type)
  },[selectedType.type])

  const getType = async() =>{
    try {
      const data = await fetchTypes();
      setListType(data);
      setError(null)
    } catch (error) {
      console.error('Erreur lors du chargement des types', error);
      setError('Erreur lors du chargement des types')
    }
  }

  const getByType = async(selectedType) =>{
    try{
      const data  = await getGrammageByType(selectedType);
      setListGrammage(data)
      //console.log("données: ", data)
    }catch (err){
      setError('Erreur lors du chargement de grammage')
    }
  }

  const handleTypeChange = (e) =>{
    const selectType = e.target.value;
    //console.log(selectType)
    const type = listType.find(tp => tp.type == selectType)
    setSelectedType(type)

    getByType(selectedType)
  }

  const handleChangePrix = (e)=>{
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setPrixRame(value);
    }else{
      setError("Veuillez saisir des chiffres positifs");
      const timer = setTimeout(() => {
        setError(null);
      }, 1500); // 3000ms = 3 seconds
  
      //return () => clearTimeout(timer);
    } 
  }

  const getCouleur = async()=>{
    try{
      const data = await fetchCouleur();
      setListCouleur(data)
      //console.log(data)
    }catch(err){
      setError("Erreur de Chargement")
    }
  }

  const getPapier = async() =>{
    try{
      const data = await fetchPapier();
      console.log(data)
      setListPapier(data)
    }catch(err){

    }
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Création de l'objet papierDto avec les valeurs actuelles
    const papierDto = {
      id: parseInt(idPaper, 10) || undefined, // Utilisation de undefined si idPaper est null ou undefined
      formatPapier: formatRame,
      quantiteParRame: quantiteParRame,
      quantiteStock: 0,
      prixRame: prixRame,
      typeId: parseInt(selectedType.id, 10),
      grammageId: parseInt(grammageId, 10),
      couleurId: parseInt(couleurId, 10),
    };
  
    try {
      const response = await createOrUpdatePapier(papierDto);
      
      setIdPaper("");
      setFormatRame("");
      setQuantiteParRame("");
      setPrixRame("");
      setSelectedType({});
      setGrammageId("");
      setCouleurId("");
      await getPapier();
      console.log("Opération validée avec succès", response.data);
    } catch (error) {
      console.error('Opération échouée:', error);
    }
  };

  const handleEdit = (paper) => {
    setIdPaper(paper.id)
    setSelectedType(paper.typePapier)
    setCouleurId(paper.couleur.id || "")
    console.log(couleurId)
    setGrammageId(paper.grammage.id)
    setPrixRame(paper.prixRame)
    setFormatRame(paper.formatPapier)
    setQuantiteParRame(paper.quantiteParRame)
    
  }

  const supprimePaper = (id) =>{
    deletePaper(id);
    getPapier();
   
  }
  return (
    <div className='content'>
      {error && <Alert color="danger">{error}</Alert>}
        <Card className="card-user">
              <CardHeader>
                <CardTitle tag="h3">Créer un papier</CardTitle>
              </CardHeader>
              <CardBody>
                <Form  onSubmit={handleSubmit}>
                  <Row>
                    <Col className="pr-1" md="4">
                      <FormGroup>
                        <label>type de Papier</label>
                        <Input id="prod" name="select" type="select" value={selectedType.type || ""} required onChange={(e) =>handleTypeChange(e)}>
                          <option value={""}>--- Selectionnez un papier---</option>
                          {
                            listType.map((paper, index) => (
                              <option key={index+1} value={paper.type}>{paper.type}</option>
                            ))
                          }
                        </Input>
                      </FormGroup>
                    </Col>
                    <Col className="pl-1" md="4">
                      <FormGroup>
                        <label > Grammage </label>
                        <Input id="prod" name="select" type="select" value={grammageId || ''} required  onChange={(e) =>setGrammageId(e.target.value)}>
                          <option value={""}>--- Selectionnez un grammage---</option>
                          {
                            listGrammage.map((gramme) =>(
                              <option value={gramme.id}>{gramme.gramme}</option>
                            ))
                          }
                        </Input>
                      </FormGroup>
                    </Col>
                    <Col className="pl-1" md="4">
                      <FormGroup>
                        <label > Couleur du papier </label>
                        <Input type="select" required name='couleur' id='couleur' value={couleurId} onChange={(e)=> setCouleurId(e.target.value)}>
                            <option value={""}>--- Selectionnez une couleur ---</option>
                            {
                               listCouleur.map((couleur, index) => (
                                <option key={index+1} value={couleur.id}>{couleur.nom}</option>
                              ))
                            }
                        </Input>
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col className="pr-1" md="4">
                      <FormGroup>
                        <label>Format du papier</label>
                        <Input
                          type="select"
                          required
                          value={formatRame || ""}
                          name='format'
                          onChange={(e) => setFormatRame(e.target.value)}
                        >
                          <option value={""}>--- Selectionnez un format ---</option>
                          <option value={'65x100'}>65x100 cm2</option>
                          <option value={"62x92"}>62x92 cm2</option>
                          <option value={"65x82 "}>65x82 cm2</option>
                          <option value={"70x100"}>70x100 cm2</option>
                        </Input>
                      </FormGroup>
                    </Col>
                    <Col className="pl-1" md="4">
                      <FormGroup>
                        <label > Prix par Rame </label>
                        <Input
                          placeholder="prix par rame"
                          type="text"
                          required
                          value={prixRame || ""}
                          name='prixRame'
                          onChange={(e) => handleChangePrix(e)}
                        />
                      </FormGroup>
                    </Col>
                    <Col className="pl-1" md="4">
                    <FormGroup>
                        <label>Quantité par rame</label>
                        <Input
                          type="select"
                          required
                          value={quantiteParRame || ''}
                          name='quantiteParRame'
                          onChange={(e) =>setQuantiteParRame(e.target.value)}
                        >
                          <option value={""}>--- Selectionnez une quantité ---</option>
                          <option>100</option>
                          <option>500</option>
                        </Input>
                      </FormGroup>
                    </Col>
                  </Row>
                  <Button color="success">Enregistrer</Button>
                </Form>
              </CardBody>
            </Card>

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
                      <th>couleur</th>
                      <th>Format</th>
                      <th>Quantité par Rame</th>
                      <th>Prix par Rame</th>
                      <th>Quantité en Stock</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                  {
                    listPapier.map((pap, index) => (
                    <tr key={index+1}>
                      <td>{pap.id}</td>
                      <td>
                      {
                          pap.typePapier ? (
                            <span>{pap.typePapier.type}</span>
                          ) : (
                            <span>Type indisponible</span>
                          )
                        }
                      </td>
                      <td>
                        {
                          pap.grammage ? (
                            <span>{pap.grammage.gramme}</span>
                          ) : (
                            <span>Grammage indisponible</span>
                          )
                        }
                      </td>
                      <td>
                        {
                          pap.couleur ? (
                            <span>{pap.couleur.nom}</span>
                          ) : (
                            <span>couleur indisponible</span>
                          )
                        }
                      </td>
                      <td>{pap.formatPapier}</td>
                      <td>{pap.quantiteParRame}</td>
                      <td>{pap.prixRame}</td>
                      <td>{pap.quantiteStock}</td>
                      <td>
                        <Button color="danger" outline size="sm" className="mr-2"  onClick={() => handleEdit(pap)} > Editer</Button>

                        <Button  color="success" outline size="sm" onClick={() => supprimePaper(pap.id)}>Supprimer</Button>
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

export default Papier