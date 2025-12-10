import React, {useEffect, useState} from 'react'
import { Table, Button, Modal, ModalHeader, ModalBody, ModalFooter  } from "reactstrap";
import { fetchDevis } from 'variables/config';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setDevisFac } from './devisSlice';


function ListDevis() {

  const [listDevis, setListDevis] = useState([]);
  const [facUp, setFacUp] = useState(false);
  const [devisfac, setLocalDevisFac] = useState([])
  const [selectedDevis, setSelectedDevis] = useState(null); 
  const [modalOpen, setModalOpen] = useState(false);
  
  const navigate = useNavigate()
  const dispatch = useDispatch();


  
  useEffect(() => {
    getDevis();
  }, [])
  
  const handleDevisChecked = (e, devis) => {
    const { checked } = e.target;

    setLocalDevisFac(prevState => {
      if (checked) {
        const devisSet = [...prevState, devis];
        setFacUp(devisSet.length > 0);  // Active le bouton si au moins un devis est sélectionné
        return devisSet;
      } else {
        const devisUp = prevState.filter(d => d.id !== devis.id);
        setFacUp(devisUp.length > 0);   // Désactive si tous les devis sont décochés
        return devisUp;
      }
    });
  };

  useEffect(() => {

    console.log(devisfac)
    
  }, [devisfac])


  const lignCheckedStyle = {
    backgroundColor: '#e0f7fa',
    fontWeight: 'bold', 
  };
  

  const getDevis = async() =>{
    const data =  await fetchDevis();
    setListDevis(data)
    console.log(data)
  }

  const openModal = (devis) => {
    setSelectedDevis(devis); // Définir le devis sélectionné
    setModalOpen(true); // Ouvrir la modal
  };

  const closeModal = () => {
    setSelectedDevis(null); // Réinitialiser le devis sélectionné
    setModalOpen(false); // Fermer la modal
  };

  const handleCreatefacture = (e) =>{
    e.preventDefault();
    try {
      dispatch(setDevisFac(devisfac));
      navigate('/admin/facture/Facform')
    } catch (error) {
      alert("Erreur de dispatch")
      console.err(error)
    }
  }

  return (
    <div> 
      {
      facUp &&  <Button onClick={handleCreatefacture}>Créer une Facture Proforma</Button>
      
      }
                <Table responsive>
                  <thead className="text-primary">
                    <tr>
                      <th></th>
                      <th>N°</th>
                      <th>Désignation</th>
                      <th>Nbre d'exemple</th>
                      <th>Caracteristiques du document</th>
                      <th>Type d'impression</th>
                      <th>Prix Unitaire</th>
                      <th>Prix Total</th>
                      <th>Détails</th>
                    </tr>
                  </thead>
                  <tbody>
                   {
                    listDevis.map((devis, index)=>{
                      const isChecked = devisfac.some(d => d.id === devis.id);
                      return(
                        <tr key={index+1} style={ isChecked ? lignCheckedStyle : {}} >
                        <td>
                        <input 
                          type="checkbox"
                          name={devis}
                          id={devis.id}
                          checked={devisfac.some(d => d.id === devis.id)}
                          onChange={(e) => handleDevisChecked(e, devis)}
                        />
                        </td>
                        <td>{devis.id}</td>
                        <td>{devis.designation}</td>
                        <td>{devis.nbreExple}</td>
                        <td>
                        {
                          devis.documentParts?.map((part, idx) => (
                            <p key={idx}>
                              <strong>{part.type}</strong>: {part.nbrePage} pages / {part.format} cm
                              <br/>
                              <strong>Nombre de couleur</strong>: {part.colorimetrie}
                            </p>
                          ))
                        }
                        </td>
                        <td>{devis.procedeImpress}</td>
                        <td>{devis.prixUnitaire}</td>
                        <td>Total</td>
                        <td>
                          <Button className="btn-round" color="info" onClick={() => openModal(devis)}>Détails</Button>
                        </td>
                      </tr>
                      )
                    })
                   }
                  </tbody>
                </Table>


                {/* Modal pour afficher les détails */}
      <Modal isOpen={modalOpen} toggle={closeModal}>
        <ModalHeader toggle={closeModal}>Détails du Devis</ModalHeader>
        <ModalBody>
          {selectedDevis ? (
            <div>
              <p>{selectedDevis.rectoVerso}</p>
              <strong>Taches et Besoin pour ce document:</strong>
              <div>
                <table className="table caption-top">
                  <caption>List of users</caption>
                  <thead>
                    <tr>
                      <th scope="col">ID</th>
                      <th scope="col">Type de taches</th>
                      <th scope="col">Categorie</th>
                      <th scope="col">Heure</th>
                      <th scope="col">Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                    {selectedDevis.documentParts?.map((part, idx) => (
                      part.taches?.map((tache, index) => (
                        <tr key={index}>
                          <td>{tache.id}</td>
                          <td>{tache.type}</td>
                          <td>{tache.categorie}</td>
                          <td>{tache.heure}</td>
                          <td>{tache.statut}</td>
                        </tr>
                      ))
                    ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <p>Aucun détail disponible</p>
          )}
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={closeModal}>
            Fermer
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  )
}

export default ListDevis