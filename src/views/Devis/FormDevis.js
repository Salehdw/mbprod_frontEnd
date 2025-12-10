import React, {useEffect, useState} from 'react'
import { fetchTypes, getGrammageByType, fetchProduits, fetchGrammages, fetchCouleur } from 'variables/config';
import { Button, Card,CardHeader, CardBody, CardTitle, FormGroup, Form, Input, Row, Col} from "reactstrap";
import { index, prod } from 'mathjs';
import { useNavigate } from 'react-router-dom';

import { useDispatch } from 'react-redux';
import { setDevisData } from './devisSlice';

function FormDevis() {

  const [selectedProd, setSelectedProd] = useState({});
  const [listProd, setListProd] = useState([]);
  const [showCarnet, setShowCarnet] = useState(false);
  const [showPlaque, setShowPlaque] = useState(false)
  const [typeImpress, setTypeImpress] = useState("")
  const [designation, setDesignation] =  useState("")
  const [chromie, setChromie] =  useState("")
  const [nbreExple, setNbreExple] =  useState("")
  const [liasse, setLiasse] =  useState("")
  const [plaque, setPlaque] = useState("")
  const [nbrePage, setNbrePage] = useState("")
  const [error, setError] = useState("");
  const [listType, setListType] = useState([])
  const [selectedType, setSelectedType] = useState({})
  const [listGrammage, setListGrammage] = useState([])
  const [grammages, setGrammages] = useState([])
  const [selectedGram, setSelectedGram] = useState([]);
  const [isChecked, setIsChecked] = useState(false)
  const [coverGramme, setCoverGramme] = useState({})
  const [listCoverGrammage, setListCoverGrammage] = useState([])
  const [coverType, setCoverType] = useState({})
  const [listCouleur, setListCouleur] = useState([])
  const [paperColor, setPaperColor] = useState({})
  const [coverChrome, setCoverChrome] = useState("")
  const [coverColor, setCoverColor] = useState({})
  const [rectoVerso, setRectoVerso] = useState(false)

  const dispatch = useDispatch();
  const navigate = useNavigate()
  
  const [format, setFormat] = useState({
    largeur:"",
    hauteur: ""
  });

  const [finition, setFinition] = useState({
    piquage: { checked: false, price: '8000', quantity: 200,matiere: {type:"Agrafes", qte:0.4}},
    rognage: { checked: false, price: '3000', quantity: 300, matiere:null },
    encartage: { checked: false, price: '8000', quantity: 50,matiere:null },
    rainage: { checked: false, price: '5000', quantity: 500, matiere:null },
    pelliculage: { checked: false, price: '3000', quantity: 300, matiere: {type:"Film lamination/pelliculage", qte:5.555E-9}},
    faconnage: { checked: false, price: '4000', quantity: 400, matiere: {type:"Scotch adhesif", qte:0.4}},
    dosCarre: { checked: false, price: '8000', quantity: 50, matiere: {type:"Colle", qte:0.004}},
    metallique: { checked: false, price: '5000', quantity: 200, matiere: {type:"Spirale en metal", qte:null}},
    plastique: { checked: false, price: '5000', quantity: 200, matiere: {type:"Spirale en plastique", qte:null}}
  });

  const [coverFinition, setCoverFinition] = useState({
    Rainage: { checked: false, price: '5000', quantity: 500, matiere:null },
    Pelliculage: { checked: false, price: '3000', quantity: 300, matiere:{type:"Film lamination/pelliculage", qte:5.555E-9}},
  });

  const {largeur, hauteur} = format

  useEffect(()=>{
    getProduits();
    getType();
    getCouleurs()
    if (coverType && coverType.type) {
        getByType(coverType.type, setListCoverGrammage);
    }
    
    if (selectedType && selectedType.type) {
        getByType(selectedType.type, setListGrammage);
    }
    getGrammage();
    // const savedFormData = localStorage.getItem('formData');
    // if (savedFormData) {
    //   const parsedData = JSON.parse(savedFormData);
    //   setDesignation(parsedData.designation || "");
    //   setSelectedProd(parsedData.selectedProd || {});
    //   setFormat(parsedData.format || { largeur: "", hauteur: "" });
    //   setChromie(parsedData.chromie || "");
    //   setNbreExple(parsedData.nbreExple || "");
    //   setLiasse(parsedData.liasse || "");
    //   setNbrePage(parsedData.nbrePage || "");
    //   setSelectedType(parsedData.selectedType || {});
    //   setSelectedGram(parsedData.selectedGram || {});
    //   setTypeImpress(parsedData.typeImpress || "");
    //   setPlaque(parsedData.plaque || "");
    //   setFinition(parsedData.finition || {
    //     piquage: false,
    //     rognage: false,
    //     encartage: false,
    //     rainage: false,
    //     pelliculage: false,
    //     faconnage: false,
    //     dosCarre: false,
    //     metallique: false,
    //     plastique: false
    //   });
    // }
  },[selectedType, coverType])

  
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
  const handleTypeChange = (e) =>{
    const selectType = e.target.value;
       const type = listType.find(tp => tp.type === selectType)
        setSelectedType(type)
  }

  const handleTypeCoverChange = (e) =>{
    const selectType = e.target.value;
       const type = listType.find(tp => tp.type === selectType)
       setCoverType(type)
  }
  const getGrammage = async() =>{
    try{
      const data  = await fetchGrammages();
      setGrammages(data)
      console.log(grammages)
    }catch (err){
      setError('Erreur lors du chargement de grammage')
    }
  }

  const handleGrammageChgange = (e) =>{
    const selectGrammage = e.target.value
    const grammage = grammages.find(gramme => gramme.gramme === selectGrammage)
    console.log(selectGrammage)
      setSelectedGram(grammage)
  }

  const handleCoverGrammage = (e) =>{
    const selectGrammage = e.target.value
    const grammage = grammages.find(gramme => gramme.gramme === selectGrammage)
    console.log(selectGrammage)
      setCoverGramme(grammage)
  }
  //Grammage par Type
  const getByType = async(type,setList) =>{
    try{
      const data  = await getGrammageByType(type);
      setList(data)
      //console.log("données: ", data)
    }catch (err){
      setError('Erreur lors du chargement de grammage')
    }
  }

//Recuperation de produit
  const getProduits = async() =>{
    try{
      const ListProduit = await fetchProduits();
      setListProd(ListProduit)
     // console.log(ListProduit)
    } catch(err){
      setError('Erreur du chargement');
    }
  }

  //si on selectionne le produit
  const handleProduitChange = (e) =>{
    const selectedValue = e.target.value;
   const product = listProd.find(prod => prod.designation === selectedValue);
   setSelectedProd(product);
   //console.log(product)
   
 }
 //si on selectionne un type d'impression
const handleTypeImpress = (e) =>{
  e.preventDefault();
  const impressSelected = e.target.value;
  setTypeImpress(impressSelected)
}
 useEffect(() => {
  //console.log(selectedProd);
  console.log(selectedType)
  setShowCarnet(selectedProd?.designation === "Carnet de reçu");
  setShowPlaque(typeImpress === "OffSet")
}, [selectedProd, typeImpress]);

// sytle de checkbox
const checkboxStyle = {
  transform: 'scale(1.5)', 
  marginRight: '10px',    
};

//l'etat de checkbox de finition
const handleFinitionChange = (e) => {
  const { name, checked } = e.target;
  setFinition(prevState => ({
    ...prevState,
    [name]: {
      ...prevState[name],
      checked,
    },
  }));
  if (checked) {
    console.log(`Finition: ${name}, Prix: ${finition[name].price}, Quantité: ${finition[name].quantity}`);
  }
};

const handleCoverFinitionChange = (e) => {
  const { name, checked } = e.target;
  setCoverFinition(prevState => ({
    ...prevState,
    [name]: {
      ...prevState[name],
      checked,
    },
  }));
  if (checked) {
    console.log(`Finition: ${name}, Prix: ${coverFinition[name].price}, Quantité: ${coverFinition[name].quantity}`);
  }
};

const getCouleurs = async()=>{
  const data = await fetchCouleur();
  setListCouleur(data);
}
const handlePaperColor = (e)=>{
  const color  = e.target.value
  const couleur = listCouleur.find(col => col.nom = color);
  setPaperColor(couleur)
}
const handleCoverColor = (e)=>{
  const color  = e.target.value
  const couleur = listCouleur.find(col => col.nom = color);
  setCoverColor(couleur)
}
const handleCouver = (e) =>{
  setIsChecked(!isChecked);
}

const handleRectoVerso = (e) =>{
  setRectoVerso(true);
}
 const handleSubmit = (e) => {
    e.preventDefault();
    if(isChecked){
      const devisData = {
        designation,
        selectedProd,
        format,
        chromie,
        nbreExple,
        liasse,
        nbrePage,
        selectedType,
        selectedGram,
        paperColor,
        typeImpress,
        plaque,
        finition,
        rectoVerso,
        coverFinition,
        coverChrome,
        coverColor,
        coverGramme,
        coverType
      };
      dispatch(setDevisData(devisData));
      navigate('/admin/devis/showDevis');
    }else{
      const devisData = {
        designation,
        selectedProd,
        format,
        chromie,
        nbreExple,
        liasse,
        nbrePage,
        selectedType,
        selectedGram,
        paperColor,
        typeImpress,
        plaque,
        finition,
        rectoVerso
      };
      dispatch(setDevisData(devisData));
      navigate('/admin/devis/showDevis');
    }
    //localStorage.setItem('formData', JSON.stringify(devisData));
    
    //console.log(designation, selectedProd.id, format, chromie, nbreExple, liasse, nbrePage,typeImpress, plaque, finition);
  };

   /***Controle***/
   useEffect(() => {
    const piquageElement = document.getElementById('piquage');
    if (piquageElement && selectedProd.designation === 'Brochure') {
      if (parseInt(nbrePage) > 64) {
        piquageElement.disabled = true;
      } else {
        piquageElement.disabled = false;
      }
    }
  }, [nbrePage, selectedProd]);


  return (
    <div  className="content">
        <Card className="card-user">
              <CardHeader>
                <CardTitle tag="h3">Créer un devis</CardTitle>
              </CardHeader>
              <CardBody>
                <h3>Produit</h3>
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col className="pr-1" md="5">
                      <FormGroup>
                        <label>Designation du Produit</label>
                        <Input
                          placeholder="Details"
                          type="text"
                          required
                          value={designation} onChange={(e) => setDesignation(e.target.value)}
                        />
                      </FormGroup>
                    </Col>
                    <Col className="px-1" md="3">
                      <FormGroup>
                        <label htmlFor="prod">Type de Produit</label>
                        <Input id="prod"  name="select" type="select" required onChange={(e) =>handleProduitChange(e)}>
                          <option value={""}>--- Selectionnez un produit---</option>
                          {
                            listProd.map((prod, index) =>(
                              <option key={index+ 1} value={prod.designation}>{prod.designation}</option>
                            ))
                          }
                          
                        </Input>
                      </FormGroup>
                    </Col>
                    <Col className="pl-1" md="4">
                      <FormGroup>
                        <label > Format Fini </label>
                        <Row >
                          <Col>
                            <Input placeholder="Largeur" type="text" value={largeur} name='largeur' required onChange={(e) => setFormat((prevState) => ({ ...prevState, largeur: e.target.value }))} />
                          </Col>
                          X
                          <Col>
                            <Input placeholder="Hauteur" type="text"  value={hauteur} name='hauteur' required onChange={(e) => setFormat((prevState) => ({ ...prevState, hauteur: e.target.value }))} />
                            </Col>
                        </Row>
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col className="pr-1" md="4">
                      <FormGroup>
                        <label>Nombre de couleur</label>
                        <Input id="exampleSelect" name="select" type="select" required value={chromie} onChange={(e) => setChromie(e.target.value)}>
                          <option value={""}>--- Selectionnez un style--</option>
                          <option value={"monochromie"}>Monochromie</option>
                          <option value={"bichromie"}>Bichromie</option>
                          <option value={"quadrichromie"} >Quadrichromie</option>
                        </Input>
                      </FormGroup>
                    </Col>
                    <Col className="pl-1" md="4">
                      <FormGroup>
                        <label>Nombre de page</label>
                        <Input
                          placeholder="Page"
                          type="number"
                          required
                          value={nbrePage} onChange={(e)=> setNbrePage(e.target.value)}
                        />
                      </FormGroup>
                    </Col>
                    <Col className="pl-1" md="4">
                      <FormGroup>
                        <label>Nombre d'exemplaire</label>
                        <Input
                          placeholder="Exemplaire"
                          type="number"
                          required
                          value={nbreExple} onChange={(e) => setNbreExple(e.target.value)}
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                    <Col className="check" md="4">
                      <input type="checkbox" id="couverture" name="couverture" style={checkboxStyle} value={isChecked} onChange={(e) =>handleCouver(e)}/>
                      <label htmlFor="couverture"><h4>La couverture</h4></label>
                    </Col>
                    <Col className="check" md="4">
                      <input type="checkbox" id="rectoVerso" name="rectoVerso" style={checkboxStyle} onChange={handleRectoVerso}/>
                      <label htmlFor="rectoVerso"><h4>Recto-Verso</h4></label>
                    </Col>
                      {showCarnet && (<Col className='pr-1' md="4">
                        <FormGroup>
                          <label>Nombre de liasse</label>
                          <Input  type='number' placeholder='Liasse' required value={liasse} onChange={(e) => setLiasse(e.target.value)}/>
                        </FormGroup>
                      </Col>)}
                    </Row>
            {/* la couverture */}

            {/* Matière première */}
  
                <h3>Matière</h3>  
              
                  <Row>
                    <Col className="pr-1" md="4">
                      <FormGroup>
                        <label>Type de papier</label>
                        <Input id="prod" name="select" type="select" required onChange={(e) =>handleTypeChange(e)}>
                          <option value={"" ||{} }>--- Selectionnez un papier---</option>
                          {
                            listType.map((paper, index) => (
                              <option key={index+1} value={paper.type}>{paper.type}</option>
                            ))
                          }
                        </Input>
                      </FormGroup>
                    </Col>
                    <Col className="pc-1" md="4">
                      <FormGroup>
                        <label>Grammage</label>
                        <Input id="prod" name="select" type="select" required onChange={(e) =>handleGrammageChgange(e)} >
                          <option value={""}>--- Selectionnez un grammage---</option>
                          {
                            listGrammage.map((gramme, index) =>(
                              <option key={index+1} value={gramme.gramme}>{gramme.gramme}</option>
                            ))
                          }
                        </Input>
                      </FormGroup>
                    </Col>
                    <Col className="pl-1" md="4">
                      <FormGroup>
                        <label>Couleur du Papier</label>
                        <Input id="prod" name="select" type="select" required  onChange={handlePaperColor}>
                          <option value={"" || {}}>--- Selectionnez une couleur ---</option>
                          {
                            listCouleur.map((color, index)=>(
                              <option key={index+1} value={color.nom}>{color.nom}</option>
                            ))
                          }
                        </Input>
                      </FormGroup>
                    </Col>
                  </Row>
                  <Row>
                  <Col className="pr-1" md="4">
                      <FormGroup>
                        <label>Procédé d'impression</label>
                        <Input id="prod" name="select" type="select" required value={typeImpress} onChange={(e) =>handleTypeImpress(e)}>
                          <option>--- Selectionnez une machime ---</option>
                          <option value="OffSet">OffSet</option>
                          <option value="Numerique">Numerique</option>
                        </Input>
                      </FormGroup>
                    </Col>
                  {showPlaque && (
                   <Col className="pr-1" md="6">
                      <FormGroup>
                        <label>Plaque</label>
                        <Input id="prod" name="select" type="select" required value={plaque} onChange={(e) => setPlaque(e.target.value)}>
                          <option value={""}>--- Selectionnez un type---</option>
                          <option >Flashage</option>
                          <option>CTP</option>
                        </Input>
                      </FormGroup>
                    </Col> 
                  )}
                  </Row>

                  {/* Matière première */}
  
                  <h4>Finition et Reluire</h4> 
                  <Row >
                    <Col className="check">
                      <input type="checkbox" id="piquage" name="piquage" style={checkboxStyle}  onChange={handleFinitionChange}/>
                      <label htmlFor="piquage"><h4>Piquâge/piqûre en cheval</h4></label>
                    </Col>
                    <Col>
                      <input type="checkbox" id="rognage" name="rognage"  style={checkboxStyle}  onChange={handleFinitionChange} />
                      <label htmlFor="rognage"><h4>Rôgnage + Amballage</h4></label>
                    </Col>
                    <Col>
                      <input type="checkbox" id="encartage" name="encartage" style={checkboxStyle}  onChange={handleFinitionChange} />
                      <label htmlFor="encartage"><h4>Encartage</h4></label>
                    </Col>
                  </Row>
                  <Row >
                    <Col className="check">
                      <input type="checkbox" id="rainage" name="rainage"  style={checkboxStyle} onChange={handleFinitionChange}/>
                      <label htmlFor="rainage"><h4>Rainage</h4></label>
                    </Col>
                    <Col>
                      <input type="checkbox" id="pelliculage" name="pelliculage" style={checkboxStyle}  onChange={handleFinitionChange} />
                      <label htmlFor="pelliculage"><h4>Pelliculage</h4></label>
                    </Col>
                    <Col>
                      <input type="checkbox" id="faconnage" name="faconnage"  style={checkboxStyle}  onChange={handleFinitionChange} />
                      <label htmlFor="faconnage"><h4>Façonnage</h4></label>
                    </Col>
                  </Row>
                  <Row >
                    <Col className="check">
                      <input type="checkbox" id="dosCarre" name="dosCarre"  style={checkboxStyle}  onChange={handleFinitionChange}/>
                      <label htmlFor="dosCarre"><h4>Dos carré</h4></label>
                    </Col>
                    <Col>
                      <input type="checkbox" id="metallique" name="metallique" style={checkboxStyle}  onChange={handleFinitionChange} />
                      <label htmlFor="metallique"><h4>Reluire Spirale métallique</h4></label>
                    </Col>
                    <Col>
                      <input type="checkbox" id="plastique" name="plastique"  style={checkboxStyle} onChange={handleFinitionChange} />
                      <label htmlFor="plastique"><h4>Reluire Spirale plastique</h4></label>
                    </Col>
                  </Row>
                  {
                    isChecked && (
                      <>
                      <h4>Couverture du produit</h4>
                      <Row>
                        <Col className="pr-1" md="3">
                      <FormGroup>
                        <label>Type de papier</label>
                        <Input id="prod" name="select" type="select" required onChange={(e) =>handleTypeCoverChange(e)}>
                          <option value={""}>--- Selectionnez un papier---</option>
                          {
                            listType.map((paper, index) => (
                              <option key={index+1} value={paper.type}>{paper.type}</option>
                            ))
                          }
                        </Input>
                      </FormGroup>
                    </Col>
                    <Col className="pc-1" md="3">
                      <FormGroup>
                        <label>Grammage</label>
                        <Input id="prod" name="select" type="select" required onChange={(e) =>handleCoverGrammage(e)} >
                          <option value={""}>--- Selectionnez un grammage---</option>
                          {
                            listCoverGrammage.map((gramme, index) =>(
                              <option key={index+1} value={gramme.gramme}>{gramme.gramme}</option>
                            ))
                          }
                        </Input>
                      </FormGroup>
                    </Col>
                    <Col className='pr-1' md="6">
                      <Row>
                        <Col>
                        <input type="checkbox" id="coverPelliculage" name="Pelliculage"  style={checkboxStyle} onChange={handleCoverFinitionChange} />
                        <label htmlFor="coverPelliculage"><h4>Pelliculage</h4></label>
                        </Col>
                        <Col>
                        <input type="checkbox" id="coverRainage" name="Rainage"  style={checkboxStyle} onChange={handleCoverFinitionChange} />
                        <label htmlFor="coverRainage"><h4>Rainage</h4></label>
                        </Col>
                      </Row>
                    </Col>
                    </Row>
                    <Row>
                    <Col className="pr-1" md="4">
                      <FormGroup>
                        <label>Nombre de couleur</label>
                        <Input id="exampleSelect" name="select" type="select" required value={coverChrome} onChange={(e) => setCoverChrome(e.target.value)}>
                          <option value={""}>--- Selectionnez un style--</option>
                          <option value="monochromie">Monochromie</option>
                          <option value="bichromie">Bichromie</option>
                          <option value="quadrichromie" >Quadrichromie</option>
                        </Input>
                      </FormGroup>
                    </Col>
                    <Col className="pl-1" md="4">
                      <FormGroup>
                        <label>Couleur du Papier</label>
                        <Input id="prod" name="select" type="select" required  onChange={handleCoverColor}>
                          <option value={"" || {}}>--- Selectionnez une couleur ---</option>
                          {
                            listCouleur.map((color, index)=>(
                              <option key={index+1} value={color.nom}>{color.nom}</option>
                            ))
                          }
                        </Input>
                      </FormGroup>
                    </Col>
                    </Row>
                  </>
                    )
                  }
                    <Button color="success">Générer</Button>
                 
                </Form>
              </CardBody>
            </Card>
    </div>
    
  )
}

export default FormDevis

                  //   <Col md="12">
                  //     <FormGroup>
                  //       <label>About Me</label>
                  //       <Input
                  //         type="textarea"
                  //         defaultValue="Oh so, your weak rhyme You doubt I'll bother, reading into it"
                  //       />
                  //     </FormGroup>
                  //   </Col>
                  // </Row>
                  // <Row>
                  //   <div className="update ml-auto mr-auto">
                  //     <Button
                  //       className="btn-round"
                  //       color="primary"
                  //       type="submit"
                  //     >
                  //       Update Profile
                  //     </Button>
                  //   </div>