import { format } from 'mathjs';
import React, { useEffect, useState, useMemo } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Card, CardBody, Table, CardHeader, CardTitle, Col, Row, Button,Form, FormGroup, Input, Alert } from 'reactstrap';
import { fetchPapier, createOrUpdateDevis } from 'variables/config';

function ShowDevis() {

    const devisData = useSelector((state) => state.devis.data);
    
    const [totalRame, setTotalRame] = useState({});
    const [totalRamePas, setTotalRamePas] = useState({});
    const [totalFinition, setTotalFinition] = useState({})
    const [docPage, setDocPage] = useState();
    const [nbrePlaque, setNbrePlaque] = useState({})
    const [propToner,setPropToner] = useState({})
    //const [prixToner, setPrixToner] = useState()
    const [formatCouv, setFormatCouv] = useState("")
    const [propCover, setPropCover] = useState({})
    const [finiCover, setFiniCover] = useState({})
    const [calage, setCalage] = useState()
    const [prixMat, setPrixMat] = useState(0)
    const [prixTotal, setPrixTotal] = useState(0)
    const [prixUnit, setPrixUnit] = useState(0)
    const [impressheure, setImpressHeure] = useState("")
    const [intPaper, setIntPaper] = useState({})
    const [coverPaper, setCoverPaper] = useState({})
    const [pourcentage, setPourcentage] = useState()
    const [tacheDevis, setTacheDevis] = useState([]);
    const [besoinImpress, setBesoinImpress] = useState([]);
    const [tacheCover, setTacheCover] = useState([])
    const [coverDto, setCoveDto] = useState({})
    const [devisId, setDevisId] =  useState()
    const [documePart, setDocumentPart] = useState([])

    const [info, setInfo] = useState("")
    const navigate = useNavigate()

    const renderTableRow = (label, value) => {
        return value ? (
          <tr key={label}>
            <th>{label}</th>
            <td>{value}</td>
          </tr>
        ) : null;
      };
    
      const formatFinition = (finition) => {
        return Object.entries(finition)
          .filter(([key, value]) => value.checked) // Filtrer les entrées dont la valeur est true
          .map(([key]) => key)
          .join(', ');
      };

      useEffect(() => {

        const defaultPaper = {formatPapier: "65x100", quantiteParRame:"500", prixRame: 27000}


        const fetchData = async () => {
          try {
            //liste de papier dans la base
            const papier = await fetchPapier();
            // recuperation de papier pour ce travail
            const allPaper = papier.find(pap => 
              pap.typePapier.type === devisData.selectedType.type &&
              pap.grammage.gramme === devisData.selectedGram.gramme
            );
            const usePaper = allPaper || defaultPaper;
            setIntPaper(usePaper)

            if (usePaper === defaultPaper) {
              setInfo(`Paier introuvable, nous utilisons le papier par défaut pour faire le calcul qui a un format ${defaultPaper.formatPapier}
                      ,quantité par rame: ${defaultPaper.quantiteParRame} 
                      et le prix à ${defaultPaper.prixRame}`)

              const timer = setTimeout(() => {
                setInfo(null);
              }, 4000);
            }

            const [rameLargeur, rameHauteur] = usePaper.formatPapier.split('x')
            //console.log(rameHauteur, rameLargeur)
            const formatDoc = devisData.format
            const docHauteur = parseInt(formatDoc.hauteur) / 10;
            const docLargeur = parseInt(formatDoc.largeur) / 10;
            if (docLargeur < docHauteur) {
              console.log("Votre document est en portrait");
            }else if (docLargeur > docHauteur) {
              console.log("Votre document est en paysage");
            }

            const formatDocParRame = formatParRame(usePaper, devisData.format);
            const nbrefeuilleDoc = calculateTotalFeuille(devisData)
            let rame = {};
            let ramePass = {}
            let besoinRame = {};
            const resultats = calculRame(nbrefeuilleDoc,usePaper, formatDocParRame)
            rame = {nbre:resultats.nbreRame, prix: resultats.prixSansPass, feuille: resultats.nbreFeuilleRame}
            setTotalRame(rame)
            ramePass =  {nbre: resultats.nbreRamePass, prix:resultats.prixPass}
            setTotalRamePas(ramePass)
            besoinRame = 
              {
              libelle: "Papier Rame",
              caracteristique: `${devisData.selectedType.type}, ${devisData.selectedGram.gramme}`,
              quantite: ramePass.nbre,
              }
            setBesoinImpress(prevBesoin => [...prevBesoin, besoinRame])
      
          } catch (error) {
            console.error('Error fetching papier:', error);
          }
        };
/*********************************************************************************/
        const finition = () =>{
          try{
            let nbFinition = {}
            const finition = Object.entries(devisData.finition).filter(([key, value]) => value.checked);
            const { totalQuantite, totalPrixFinition,dureTotal, detailsFinition } = CalculFinition(finition,devisData.nbreExple);
             nbFinition = {prix: totalPrixFinition.toFixed(2) , dure:dureTotal.toFixed(2)}
             setTotalFinition(nbFinition);
             setTacheDevis(detailsFinition)
             console.log(detailsFinition);
             
            
             let nbCover = {}
             let details = [];
             if(devisData.coverFinition){
              const coverFini = Object.entries(devisData.coverFinition).filter(([key, value]) => value.checked);
              const finiC = CalculFinition(coverFini, devisData.nbreExple);
              nbCover = {prix: finiC.totalPrixFinition.toFixed(2) , dure:finiC.dureTotal.toFixed(2)}
              setFiniCover(nbCover);
              details = finiC.detailsFinition
              setTacheCover(details)

             }else{
              console.log("Aucune finition pour la couverture")
              nbCover = {prix: 0, dure: 0}
              setFiniCover(nbCover)
             }
          }catch (error){
            console.error("Error de chargement");
            
          }
        }

/*********************************************************************************/      
        const tonerPlaque = () =>{
          let besoinPT = {};
          try{

            const quatreUp = { type: "4_Up", ...calculPlaque(745, 605, parseInt(devisData.format.largeur), parseInt(devisData.format.hauteur)) };

            const canon = {
                type: "Canon",
                autoNoir : 36000,
                autoColor: 19000,
                prixToner: 35000
              }
      
              const sharp = {
                type: "Sharp",
                autoNoir : 40000,
                autoColor: 24000,
                prixToner: 45000,
              }
              const ricoh = {
                type: "Ricoh",
                autoNoir : 42000,
                autoColor: 28000,
                prixToner: 40000,
              }
      
              if (devisData.typeImpress === "OffSet") {
                const qUp = calculerNombreDePlaques(devisData,quatreUp);
                setNbrePlaque(qUp);
                const cal = parseInt(qUp.nbre)*5000
                besoinPT = 
                  {
                    libelle: "Plaque Offset",
                    caracteristique: qUp.type,
                    quantite: qUp.nbre
                  }
                
                setCalage(cal);
                //console.log(nbrePlaque)
              } else {
                //console.log("Numérique");
                const ca_non = calculToner(devisData, canon)
                const sha_rp = calculToner(devisData, sharp)
                const ri_coh = calculToner(devisData, ricoh)
                const couMinToner = comparerPrixToner(ca_non, sha_rp, ri_coh)
                const tonerMin = couMinToner.tonerMin
                setPropToner({
                  quantiteToner : tonerMin.quantiteToner.toFixed(2),
                  coutToner: tonerMin.coutToner.toFixed(2)
                }) 
                besoinPT = 
                  {
                    libelle: "Toner/Encre",
                    caracteristique: tonerMin.type,
                    quantite: tonerMin.quantiteToner,
                  }
              }
              setBesoinImpress(prevBesoin => [...prevBesoin, besoinPT]);
          }catch(error){
            console.error("Erreur de Chargement");
            
          }
        }
/*********************************************************************************/      
        const cover = async() =>{
          try {
            if(devisData.coverType){
              const papier = await fetchPapier();
              const onePapier = papier.find(pap => 
                pap.typePapier.type === devisData.coverType.type &&
                pap.grammage.gramme === devisData.coverGramme.gramme
              );

              const couvPaper = onePapier|| defaultPaper;;
              setCoverPaper(couvPaper);

            let coformat = {}
            const couvFormat = formatCover(devisData)
            coformat = {
              largeur: couvFormat.largeur,
              hauteur : couvFormat.hauteur
            }
            setFormatCouv(`${couvFormat.largeur}x${couvFormat.hauteur} `)
            //console.log(`larguer: ${couvFormat.largeur} mm && hauteur: ${couvFormat.hauteur} mm && le dos: ${couvFormat.dos} mm`)
            const formatCouvRame = formatParRame(couvPaper,coformat)
            const nbrePaperCouv = calculRame(parseInt(devisData.nbreExple),couvPaper,formatCouvRame)
            setPropCover({
              coverRame: nbrePaperCouv.nbreRame.toFixed(2),
              coverPass: nbrePaperCouv.nbreRamePass.toFixed(2),
              prixRameCover: nbrePaperCouv.prixSansPass.toFixed(2),
              prixCoverPass: nbrePaperCouv.prixPass,
              idPaper: couvPaper.id,
            })
            const updateTache = [
              ...tacheCover,
              {
              type:"Impression",
              categorie:'Offest/Numerique',
              prix: null,
              heure:null,
              active: false,
              statut:false,
              besoins:[
                {
                  libelle:"Papier Rame",
                  caracteristique:`${coverPaper.typePapier.type}, ${coverPaper.grammage.gramme}`,
                  quantite: nbrePaperCouv.nbreRamePass,
                }
              ]
            }]
            setTacheCover(updateTache)
            console.log(updateTache)
            //console.log({nbrePaperCouv});
            }
          } catch (error) {
            console.error("Erreur de chargement");
            
          }
        }

/*****************************************************************************************************************/
  fetchData();
  finition();
  tonerPlaque();
  cover();

}, [devisData]);

const calculerTotal = useMemo(() => {
  let matPrix = parseFloat(totalRamePas.prix) + parseFloat(totalFinition.prix) + 
                (devisData.typeImpress === "OffSet" ? (nbrePlaque.prix || 0 )+ (parseInt(calage) || 0) : parseFloat(propToner.coutToner) || 0);
  console.log(`prix Rame : ${totalRamePas.prix}`);
  console.log(`Prix finition : ${totalFinition.prix}`); 

  if (devisData.coverType) {
    matPrix += parseFloat(propCover.prixCoverPass) + (parseFloat(finiCover.prix) || 0);
  }
  return matPrix;
},[totalRamePas.prix,totalFinition.prix, devisData.typeImpress,nbrePlaque.prix,calage, propToner.coutToner, propCover.prixCoverPass, finiCover.prix]); 

const impression = useMemo(() => {
  console.log("Feuile:",totalRame.feuille,)
  console.log("Plaque:", nbrePlaque.nbre,)
  let heureImp = 0;
  if (devisData.typeImpress === "OffSet" && totalRame.feuille && nbrePlaque.nbre ) {
    const heureCalage = 0.33 * nbrePlaque.nbre;
    console.log('Heure de calage:', heureCalage);
    heureImp = Math.ceil(totalRame.feuille / 4000) + heureCalage;
  } else {
    const impress = 50;
    heureImp = Math.ceil(((totalRame.feuille * 8) / impress) / 60);
  }
  console.log('Total heureImp:', heureImp);
  return heureImp;
}, [devisData.typeImpress, totalRame.feuille, nbrePlaque.nbre]);

  useEffect(() => {
    if(calculerTotal){
      setPrixMat(calculerTotal)
    }

    if(impression){
      setImpressHeure(impression)
    }
  }, [calculerTotal, impression])
  
  
/*********Tcahe et besoin */
const nouvelleTacheImpression = useMemo(() => {
  if (impression && besoinImpress && besoinImpress.length > 0) {
    const categorieImpression = devisData.typeImpress === "OffSet" ? "OffSet" : "Numérique";
    return {
      type: "Impression",
      categorie: categorieImpression,
      prix: null,
      heure: impression,
      active: false,
      statut: false,
      besoins: besoinImpress.map(bs => ({
        libelle: bs.libelle,
        caracteristique: bs.caracteristique,
        quantite: bs.quantite
      }))
    };
  }
  return null;
}, [besoinImpress, devisData.typeImpress, impression]);

const couverture = useMemo(() => {
  if (propCover && propCover.idPaper && tacheCover.length > 0) {
    return {
      colorimetrie: devisData.coverChrome,
      papierId: parseInt(propCover.idPaper, 10),
      taches: tacheCover.map(tc => ({
        type: tc.type,
        categorie: tc.categorie,
        prix: tc.prix,
        active: tc.active,
        statut: tc.statut,
        besoins: tc.besoin
      })),
    };
  }
  return null;
}, [propCover, devisData.coverChrome, tacheCover]);



useEffect(() => {
  if (nouvelleTacheImpression) {
    setTacheDevis(prevTaches => {
      const tacheImpression = [...prevTaches, nouvelleTacheImpression];
      return tacheImpression;
    });
  }
}, [nouvelleTacheImpression]);

useEffect(() => {
  if (couverture) {
    setCoveDto(couverture);
  }
}, [ couverture]);

const documentParts = useMemo(() =>{
  const docInt = {
    type: "Interieur",
    nbrePage: devisData.nbrePage,
    format:  `${devisData.format.largeur}x${devisData.format.hauteur}`,
    colorimetrie: devisData.chromie,
    tacheDto : tacheDevis,
  }
  console.log("Tache de l'interieur: ", tacheDevis)

  let docCover = {}
  if(devisData.coverType){
    docCover = {
      type: "Couverture",
      nbrePage: "1",
      format:  formatCouv,
      colorimetrie: devisData.coverChrome,
      tacheDto:tacheCover,
    }
  }else{
    docCover = null;
  }

  console.log("Tache de l'interieur: ", tacheCover)

  return {
    docInt,
    docCover
  }

},[devisData.nbrePage, devisData.format, devisData.chromie, devisData.coverChrome, devisData.coverType, tacheDevis, tacheCover])

useEffect(()=>{
  if(documentParts.docCover !== null){
    setDocumentPart([documentParts.docCover, documentParts.docInt])
  }else{
    setDocumentPart([documentParts.docInt])
  }
    console.log('Document: ', documentParts)
},[documentParts]);

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/*****************************************************************************************************************/

const handlePourChange = (e) =>{
  const pourcent = parseFloat(e.target.value);
  setPourcentage(pourcent);
  const totalPrix = prixMat + (prixMat*pourcent)/100
  setPrixTotal(totalPrix || 0)
  
  const unit = totalPrix/ parseInt(devisData.nbreExple)
  setPrixUnit(unit || 0)
}

/****Calculer le nombre de page par plaque****/
      const calculPlaque = (xp, yp, xd, yd) => {
        // Calcul pour Orientation Portrait
        const nbreXPortrait = Math.floor(xp / (xd + 5));
        const nbreYPortrait = Math.floor((yp - 50) / (yd + 5));
        const totalPagesPortrait = nbreXPortrait * nbreYPortrait;
      
        // Calcul pour Orientation Paysage
        const nbreXPaysage = Math.floor(xp / (yd + 5));
        const nbreYPaysage = Math.floor((yp - 50) / (xd + 5));
        const totalPagesPaysage = nbreXPaysage * nbreYPaysage;
      
        //console.log(`Plaque Orientation Portrait donne ${totalPagesPortrait} pages et X = ${nbreXPortrait}, Y = ${nbreYPortrait}`);
        //console.log(`Plaque Orientation Paysage donne ${totalPagesPaysage} pages et X = ${nbreXPaysage}, Y = ${nbreYPaysage}`);
        return {
          totalPagesPortrait,
          totalPagesPaysage
        };
      };

      /****Calculer le nombre de page par plaque****/
      const calculerNombreDePlaques = (devisData, n_UP) => {
        let catPLaque = {};
        let nbreP = 0;
        let prixPlaque = 0
        let besoinPlaque = {}
        const formatInt = devisData.format;
      
        switch (devisData.chromie) {
          case "monochromie":
            if (parseInt(formatInt.largeur) < parseInt(formatInt.hauteur)) {
              
            } else {
              
            }
            const nbrePorM= devisData.liasse !== ""  ? parseInt(devisData.nbrePage) * 2 : Math.ceil(parseInt(devisData.nbrePage) / n_UP.totalPagesPortrait)
            const nbrePayM= devisData.liasse !== ""  ? parseInt(devisData.nbrePage) * 2 : Math.ceil(parseInt(devisData.nbrePage ) / n_UP.totalPagesPaysage)
            nbrePayM < nbrePorM ?  nbreP = nbrePayM : nbreP = nbrePorM
             prixPlaque = devisData.plaque === "Flashage"? (nbreP*10000)/4: (nbreP*10000);
            catPLaque = {
              type: n_UP.type,
              nbre: nbreP,
              prix : prixPlaque
            };
            //console.log(devisData.chromie, catPLaque);
            break;
          case "bichromie":
           const  nbrePorB= devisData.liasse !== "" ? parseInt(devisData.nbrePage) * 4 : Math.ceil((parseInt(devisData.nbrePage ) / n_UP.totalPagesPortrait)) * 2
           const  nbrePayB= devisData.liasse !== ""  ? parseInt(devisData.nbrePage) * 4 : Math.ceil((parseInt(devisData.nbrePage ) / n_UP.totalPagesPaysage)) * 2
           nbrePayB < nbrePorB ?  nbreP = nbrePayB : nbreP = nbrePorB
            prixPlaque = devisData.plaque === "Flashage"? (nbreP*10000)/4: (nbreP*10000);
           catPLaque = {
              type: n_UP.type,
              nbre:nbreP,
              prix : prixPlaque
            };
            //console.log(devisData.chromie, catPLaque);
            break;
          case "quadrichromie":
           const nbrePorQ= devisData.liasse !== "" ? devisData.nbrePage * 8 : Math.ceil((parseInt(devisData.nbrePage) / n_UP.totalPagesPortrait)) * 4
           const nbrePayQ = devisData.liasse !== "" ? devisData.nbrePage * 8 : Math.ceil((parseInt(devisData.nbrePage) / n_UP.totalPagesPaysage)) * 4
           nbrePayQ < nbrePorQ ?  nbreP = nbrePayQ : nbreP = nbrePorQ
           prixPlaque = devisData.plaque === "Flashage"? (nbreP*10000)/4: (nbreP*10000);
           catPLaque = {
              type: n_UP.type,
              nbre: nbreP,
              prix: prixPlaque
            };
            //console.log(devisData.chromie, catPLaque);
            break;
          default:
            console.log("Couleur non définie");
        }

        besoinPlaque = {
          libelle: "Plaque OffSet",
          caracteristique: catPLaque.type,
          quantite: catPLaque.nbre
        }
        return catPLaque;
      };

/*********************************************************************************************/

      /****Calcul toner****/
      const calculToner = (devisData, toner) => {
        let catToner = {};
        let couvertureParPage = 40;
        let besoinToner= {}
        let pagesTotales = parseInt(devisData.nbrePage)*parseInt(devisData.nbreExple);
        let autoToner = devisData.chromie === "monochromie" ? toner.autoNoir : toner.autoColor;
    
        let quantiteToner = devisData.chromie === "monochromie" ? (pagesTotales * couvertureParPage / 100) / autoToner:((pagesTotales * couvertureParPage / 100) / autoToner)*4;
        let coutToner = quantiteToner * parseInt(toner.prixToner);

        
        catToner = {
            quantiteToner: quantiteToner,
            coutToner: coutToner
        };
        return catToner;
    };

    const comparerPrixToner = (toner1, toner2, toner3) => {
      let prixMin = Math.min(toner1.coutToner, toner2.coutToner, toner3.coutToner);
      let result = '';
      let tonerMin = {};
  
      if (prixMin === toner1.coutToner) {
          result += "Canon a le prix le plus bas: " + toner1.coutToner + " FCFA.\n";
          tonerMin = toner1
      }
      if (prixMin === toner2.coutToner) {
          result += "Sharp a le prix le plus bas: " + toner2.coutToner + " FCFA.\n";
          tonerMin = toner2
      }
      if (prixMin === toner3.coutToner) {
          result += "Ricoh a le prix le plus bas: " + toner3.coutToner + " FCFA.\n";
          tonerMin = toner3
      }
      return {result, tonerMin};
  };
/*********************************************************************************************/

      /****calcul de les heures et le prix de la finition****/
      const CalculFinition = (finition, nbreFinition) => {
        let totalQuantite = 0;
        let totalPrixFinition = 0;
        let dureTotal = 0;
        const detailsFinition = [];
      
        finition.forEach(([key, value]) => {
          const quantite = value.quantity;
          const duree = parseInt(nbreFinition)/quantite;
          const prix = parseFloat(value.price)*duree;
          const qte = value.matiere && value.matiere.qte ? Math.ceil(parseFloat(value.matiere.qte) * nbreFinition) : 0;
          const libelleBesoin = value.matiere && value.matiere.type ? value.matiere.type : null;  
          totalQuantite += quantite;
          totalPrixFinition += prix;
          dureTotal += duree
      
          detailsFinition.push({
            type: "Finition",
            categorie: key,
            prix: prix,
            heure: duree.toFixed(2),
            active: false,
            statut: false,
            besoins:[
              {
                libelle: libelleBesoin,
                caracteristique: null,
                quantité: qte,
              }
            ],
          });
        });
      
        return {
          totalQuantite,
          totalPrixFinition,
          dureTotal,
          detailsFinition
        };
        };
/*********************************************************************************************/

      /**Calcul nombre de feuille du document sur une feuille rame */

      const formatParRame = (papier, format) =>{

        let formatDocParRame = 0
        const [rameLargeur, rameHauteur] = papier.formatPapier.split('x')
            console.log(rameHauteur, rameLargeur)

            const docHauteur = parseInt(format.hauteur) / 10;
            const docLargeur = parseInt(format.largeur) / 10;

            const hauteur = Math.floor(rameHauteur / docHauteur);
            const largeur = Math.floor(rameLargeur / docLargeur);
            formatDocParRame = hauteur * largeur;

            return formatDocParRame
      }

      /****Cacul Total Feuille****/
      const calculateTotalFeuille = (devisData) => {
          // Calcul du nombre de pages
          let nbreTotalFeuille = 0
          const docPage = devisData.rectoVerso 
              ? Math.ceil(parseInt(devisData.nbrePage) / 2) 
              : parseInt(devisData.nbrePage);

        if (devisData.liasse) {
          nbreTotalFeuille =  parseInt(devisData.nbreExple) * docPage * parseInt(devisData.liasse);
        } else {
          nbreTotalFeuille =  parseInt(devisData.nbreExple) * docPage;
        }

        return nbreTotalFeuille;
      };

      /****Calcul du nombre et le prix de la rame****/
      const calculRame = (nbreFeuille, usePaper, formatDocParRame) => {  
        
        // Calcul du nombre de feuilles par rame
        const nbreFeuilleRame = Math.ceil(nbreFeuille / formatDocParRame);
      
        // Calcul du nombre de rames
        const nbreRame = nbreFeuilleRame / parseInt(usePaper.quantiteParRame);
        const nbreRamePass = (nbreRame * 0.1 + nbreRame);
      
        // Calcul du prix
        const prixPass = nbreRamePass * parseInt(usePaper.prixRame);
        const prixSansPass = nbreRame * parseInt(usePaper.prixRame);
      
        // Retour des résultats
        return {
          nbreFeuilleRame,
          nbreRame,
          nbreRamePass,
          prixPass,
          prixSansPass,
        };
      };
/*********************************************************************************************/

      const epaiPapier = (grm)=>{
        let epaisseur = 0;
        switch(grm){
          case "Fin (52 - 63 g/m2)":
            epaisseur = 0.08
            break; 
          case "Ordinaire 1 (64 - 81 g/m2)":
            epaisseur = 0.10
            break; 
          case "Ordinaire 2 (82 - 105 g/m2)":
            epaisseur = 0.12
            break; 
          case "Epais 1 (106 - 163 g/m2)":
            epaisseur = 0.15
            break;
          case "Epais 2 (164 - 220 g/m2)":
            epaisseur = 0.18
            break; 
          case "Epais 3 (221 - 256 g/m2)":
            epaisseur = 0.28
            break;
            case "Epais 4 (257 - .... g/m2)":
            epaisseur = 0.34
            break;
          default:
            console.log("Erreur de grammage")
        }
        return epaisseur;
      }
      const dosCover = (devisData) =>{
        let dos = 0;
        const epaiPaper = epaiPapier(devisData.selectedGram.gramme)
        const epaiCover = epaiPapier(devisData.selectedGram.gramme)
        if(devisData.coverType && devisData.rectoVerso){
          dos = (parseInt(devisData.nbrePage)/2)*epaiPaper + epaiCover
        }else if(devisData.coverType){
          dos = (parseInt(devisData.nbrePage))*epaiPaper + epaiCover
        }else{
          console.log("Erreur lors du calcul du dos de la couverture")
        }
        return dos
      }
      const formatCover= (devisData) =>{
        let hauteur =0;
        let largeur= 0;
        const dos = dosCover(devisData);
        if(devisData.coverType){
          hauteur = parseInt(devisData.format.hauteur);
          largeur = Math.ceil(parseInt(devisData.format.largeur)*2 + dos)
        }

        return{
          hauteur,
          largeur,
          dos
        }

      }

  /*********************************************************************************************/
  //////////////////////////////////////////////////////////////////////////////////////////////

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!devisData) {
      console.error("Les données du devis sont manquantes.");
      return;
    }
  
    const { designation, selectedProd, format, typeImpress, nbreExple, rectoVerso, liasse } = devisData;
  
    if (!designation || !selectedProd || !format) {
      console.error("Les données du devis sont incomplètes.");
      return;
    }
  
    const devisDto = {
      designation,
      documentPart: documePart,
      produitId: parseInt(selectedProd.id, 10),
      procedeImpress: typeImpress,
      nbreExple,
      rectoVerso,
      liasse,
      papierId: parseInt(intPaper.id),
      pourcentage,
      prixUnit,
    };
  
    try {
      const response = await createOrUpdateDevis(devisDto);
      navigate('/admin/devis/listDevis');
    } catch (error) {
      console.error("Erreur lors de la création ou mise à jour du devis :", error);
    }
  
    console.log("Mon devis: ", devisDto);
  };

  return (
    <div className="content">
        <Card className='card-user'>
            <CardHeader>
                <CardTitle tag={'h3'}>Aperçu du devis</CardTitle> 
                {info && <Alert color="info">{info}</Alert>}
            </CardHeader>
            <CardBody>
               {devisData && ( 
                <Table striped>
                  <title>Information du produit</title>
                <tbody>
                  {renderTableRow("Designation", devisData.designation)}
                  {renderTableRow("Produit Sélectionné", devisData.selectedProd.designation)}
                  {devisData.format && renderTableRow("Format", `${devisData.format.largeur} x ${devisData.format.hauteur}`)}
                  {renderTableRow("Nombre de couleur du produit", devisData.chromie)}
                  {renderTableRow("Couleur du papier du produit", devisData.paperColor.nom)}
                  {renderTableRow("Nombre d'Exemplaires", devisData.nbreExple)}
                  {renderTableRow("Liasse", devisData.liasse)}
                  {renderTableRow("Nombre de Pages", devisData.nbrePage)}
                  {renderTableRow("Type de Papier Sélectionné", devisData.selectedType.type)}
                  {renderTableRow("Type du grammage Sélectionné", devisData.selectedGram.gramme)}
                  {renderTableRow("Type d'Impression", devisData.typeImpress)}
                  {renderTableRow("Plaque", devisData.plaque)}
                  {devisData.finition && renderTableRow("Finition du produit", formatFinition(devisData.finition))}
               
                  {devisData.coverType && (<th><h4>Couverture du Produit</h4></th>)}
                  {devisData.coverType && (renderTableRow("Format de la couverture", formatCouv))}
                  {devisData.coverType && (renderTableRow("Type du Papier", devisData.coverType.type))}
                  {devisData.coverGramme && (renderTableRow("Grammage du papier", devisData.coverGramme.gramme))}
                  {devisData.coverColor && (renderTableRow("Couleur du Papier", devisData.coverColor.nom))}
                  {devisData.coverChrome &&(renderTableRow("Nombre de couleur de la couverture", devisData.coverChrome))}
                  {devisData.coverFinition && (devisData.coverFinition && renderTableRow("Finition de la couverture", formatFinition(devisData.coverFinition)))}
                </tbody>
              </Table>)}
            </CardBody>
        </Card>
        <Card className='card-user'>
        <CardHeader>
                <CardTitle tag={'h3'}>Matiere</CardTitle>
            </CardHeader>
          <CardBody>
          {devisData && (<Table striped>
                  <title>Calcul Matiere</title>
                <tbody>
                  {renderTableRow("Nombre  Total de la rame", `${totalRame.nbre} rame(s)`)}
                  {renderTableRow("Prix total de la rame", `${totalRame.prix} FCFA`)}
                  {renderTableRow("Nombre Total de la rame avec Pass", `${totalRamePas.nbre} rame(s)`)}
                  {renderTableRow("Prix Total de la rame avec Pass", `${totalRamePas.prix} FCFA`)}
                  {renderTableRow("Prix Total de la fintion", `${totalFinition.prix} FCFA`)}
                  {renderTableRow("Durée Total de la fintion", `${totalFinition.dure} heure(s)`)}
                  {devisData.coverType && (
                    <React.Fragment>
                      {renderTableRow("Nombre Total de la rame pour la couverture", `${propCover.coverRame} rame(s)`)}
                      {renderTableRow("Prix total de la rame pour la couverture", `${propCover.prixRameCover} FCFA`)}
                      {renderTableRow("Nombre Total de la rame pour la couverture avec Pass", `${propCover.coverPass} rame(s)`)}
                      {renderTableRow("Prix total de la rame pour la couverture avec Pass", `${propCover.prixCoverPass} FCFA`)}
                      {renderTableRow("Prix de la fintion Pour la couverture", `${finiCover.prix} FCFA`)}
                      {renderTableRow("Durée de la fintion", `${finiCover.dure} heure(s)`)}
                    </React.Fragment>
                  )}
                  {devisData.typeImpress === "OffSet" ? (
                    
                      <React.Fragment >
                        {renderTableRow(`Nombre de plaque du type ${nbrePlaque.type}`, nbrePlaque.nbre)}
                        {renderTableRow(`Prix de plaque ${nbrePlaque.type}`, `${nbrePlaque.prix} FCFA`)}
                        {renderTableRow("Calage + Lavage", `${calage} FCFA`)}
                      </React.Fragment>
                  ) : (
                    propToner && (
                      <React.Fragment>
                        {renderTableRow(`Quantité d'encre/toner nécessaire`, `${propToner.quantiteToner} gramme`)}
                        {renderTableRow(`Coût d'encre/toner nécessaire`, `${propToner.coutToner} FCFA`)}
                      </React.Fragment>
                    )
                  )}
                  {renderTableRow("Les heures d'impression", `${impressheure} heure(s)`)}
                </tbody>
              </Table>)}
              <Form>
              <Row>
                <Col className="pr-1" md="3">
                      <FormGroup>
                        <label><h4>Energie + Main d'oeure en %</h4></label>
                        <Input
                          placeholder="pourcentage %"
                          type="number"
                          required
                          onChange={(e)=>handlePourChange(e)}
                          
                        />
                      </FormGroup>
                    </Col>
                </Row>
                <Row>
                  <Table striped>
                    <tbody>
                      {renderTableRow("Prix Total de Matiere", `${prixMat.toLocaleString()} FCFA`)} 
                      {renderTableRow("Prix Total", `${prixTotal.toLocaleString()} FCFA`)} 
                      {renderTableRow("Prix unitaire", `${prixUnit.toLocaleString()} FCFA`)} 
                    </tbody>
                  </Table> 
                </Row>
              <Button color="danger" outline size="sm" className="mr-2" onClick={handleSubmit}> Enregistrer</Button>
              <Button  color="success" outline size="sm" >Enregistrer & PDF</Button>
              </Form>
          </CardBody>
        </Card>
    </div>
  )
}

export default ShowDevis