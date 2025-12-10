// src/config.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api'; // Remplacez par l'URL de votre backend

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Récuperation de type de Papier
export const fetchTypes = async () => {
  try {
    const response = await apiClient.get('/getType');
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération des types', error);
    throw error;
  }
};
//Creation de Type de Papier
export const createType = async (type) => {
  try {
    const response = await apiClient.post('/createType', type);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la création du type', error);
    throw error;
  }
};
//Mise à jour de Type de Papier
export const updateType = async (id, updatedType) => {
  try {
    const response = await apiClient.put(`/updateType/${id}`, updatedType);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la mise à jour du type', error);
    throw error;
  }
};
//Suppression de Type de Papier
export const deleteType = async (id) => {
  try {
    await apiClient.delete(`/deleteType/${id}`);
  } catch (error) {
    console.error('Erreur lors de la suppression du type', error);
    throw error;
  }
};

// Récuperation de Grammages
export const fetchGrammages = async () => {
  try {
    const response = await apiClient.get('/listGrammage');
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération des grammages', error);
    throw error;
  }
};
//Creation de Grammages
export const createGrammage = async (grammage) => {
  try {
    const response = await apiClient.post('/createGrammage', grammage);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la création du grammage', error);
    throw error;
  }
};
//Mise à jour de Grammages
export const updateGrammage = async (id, updatedGrammage) => {
  try {
    const response = await apiClient.put(`/updateGrammage/${id}`, updatedGrammage);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la mise à jour du grammage', error);
    throw error;
  }
};
//Supprimer un grammage
export const deleteGrammage = async (id) => {
  try {
    await apiClient.delete(`/deleteGrammage/${id}`);
  } catch (error) {
    console.error('Erreur lors de la suppression du grammage', error);
    throw error;
  }
};

export const getGrammageByType = async(type) =>{
    try{
        const response = await apiClient.get(`/getByType/${type}`);
        return response.data;
    } catch(error){
        console.error('Erreur lors du chargement de grammage');
        throw error
    }
}

//Produit

export const fetchProduits = async() =>{
  try{
    const response = await apiClient.get("/ListProduit")
    return response.data
  }catch(error){
    console.error("Erreur lors du chargement de produit");
    throw error;
  }
}

//Couleur
export const fetchCouleur = async()=>{
  try{
    const response = await apiClient.get("/listCouleur");
    return response.data;
  }catch(err){
    console.error("Erreur lors de chargement de couleurs");
    throw err;
  }
}

//Papier

export const createOrUpdatePapier = async (papier) => {
  try {
    if (papier.id) {
      const response = await apiClient.put(`/updatePaper/${papier.id}`, papier);
      console.log('Papier mis à jour avec succès:', response.data);
    } else {
      const response = await apiClient.post("/createPaper", papier);
      console.log('Papier créé avec succès:', response.data);
    }
  } catch (error) {
    console.error('Erreur lors de la création ou de la mise à jour:', error);
  }
};

export const fetchPapier = async() =>{
  try{
    const response = await apiClient.get("/listPaper")
    return response.data
  }catch(err){
    console.error("Erreur lors de chargement du papier")
    throw err;
  }
}

export const deletePaper = async(id) =>{
  try{
    await apiClient.delete(`/deletePaper/${id}`)
    console.log("Papier supprimer")
  }catch(err){
    console.error("Erreur de suppression")
  }
}

////Devis
export const createOrUpdateDevis = async (devis) => {
  try {
    if (devis.id) {
      const response = await apiClient.put(`/updateDevis/${devis.id}`, devis);
      console.log('Devis mis à jour avec succès:', response.data);
    } else {
      const response = await apiClient.post("/createDevis", devis);
      console.log('Devis créé avec succès:', response.data);
    }
  } catch (error) {
    console.error('Erreur lors de la création ou de la mise à jour:', error);
  }
};

export const fetchDevis = async() =>{
  try {
    const response = await apiClient.get("/listDevis")
    return response.data
  } catch (error) {
    console.error("Erreur lors de chargement de la liste de devis")
    throw error;
  }
}

//Facture

export const createOrUpdateFacture = async(facture) =>{
  try {
    let response
    if(facture.id){
       response = await apiClient.put(`/updateFacture/${facture.id}`, facture)
      console.log('Facture mise à jour avec succès:', response.data);
    }else{
      response = await apiClient.post("/createFacture", facture)
      console.log('Facture créées avec succès:', response.data);
    }

    return response
    
  } catch (error) {
    console.error("Operation echouée", error);
    throw error;
  }
}

export const fetchFacture = async() =>{
  try {
    const response = await apiClient.get('/listFacture');
    return response.data
  } catch (error) {
    console.error("Erreur lors de chargement de la liste")
    throw error;
  }
}