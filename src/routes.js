/*!

=========================================================
* Paper Dashboard React - v1.3.2
=========================================================

* Product Page: https://www.creative-tim.com/product/paper-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

* Licensed under MIT (https://github.com/creativetimofficial/paper-dashboard-react/blob/main/LICENSE.md)

* Coded by Creative Tim

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/
import Dashboard from "views/Dashboard.js";
import Notifications from "views/Notifications.js";
import Icons from "views/Icons.js";
import Typography from "views/Typography.js";
import TableList from "views/Tables.js";
import Maps from "views/Map.js";
import UserPage from "views/User.js";
import Devis from "views/Devis/index";
import UpgradeToPro from "views/Upgrade.js";
import ListFacture from "views/Facture/ListFacture";
import FormDevis from "views/Devis/FormDevis";
import Produit from "components/Matiere/produit";
import TypePapier from "components/Matiere/typePapier";
import Grammage from "components/Matiere/grammage";
import Papier from "components/Matiere/papier";
import { layouts } from "chart.js";
import DossierForm from "views/Production/DossierForm";

var routes = [
  {
    path: "/dashboard",
    name: "Dashboard",
    icon: "nc-icon nc-bank",
    component: <Dashboard />,
    layout: "/admin",
  },
  {
    path: "/devis",
    name: "Gestion de devis",
    icon: "nc-icon nc-diamond",
    layout: "/admin",
  
    children : [
      {
          path:"/produit",
          name:"Ajouter un produit",
          icon:"",
          component:<Produit/>
      },
      {
          path:"/listDevis",
          name:"Liste des devis",
          icon:"",
          component:<Devis/>,
      },
      {
          path:"#",
          name: "Généerer un proforma",
          icon:"",
          component:<ListFacture/>,
      },
      {
          path:"#",
          name:"Ouvir un dossier de production",
          icon:"",
          component:"",
      },
  ]
  },
  {
    path:'/production',
    name:'Gestion de Production',
    icon:'nc-icon nc-diamond',
    layout:'/admin',

    children : [
      {
          path:"/dossier",
          name:"Ouvrir un dossier",
          icon:"",
          component:<DossierForm/>
      },
  ]
  },
  {
    path: "/facture",
    name: "Gestion de Facture",
    icon: "nc-icon nc-diamond",
    component: <ListFacture />,
    layout: "/admin",

  },
  // {
  //   path: "/produit",
  //   name: "Produit",
  //   icon: "nc-icon nc-diamond",
  //   component: <Produit />,
  //   layout: "/admin",
  // },
  {
    path: "/gestionPapier",
    name: "Gestion de Papier",
    icon: "nc-icon nc-diamond",
    component: "",
    layout: "/admin",
    children:[
      {
        path:'/type',
        name:"Type de Papier",
        icon:"",
        component: <TypePapier />
      },
      {
        path:'/grammage',
        name:"Grammage",
        icon:"",
        component: <Grammage />
      },
      {
        path:'/papier',
        name:"Créer un papier",
        icon:"",
        component: <Papier />
      }
    ]
  },
  {
    path: "/maps",
    name: "Maps",
    icon: "nc-icon nc-pin-3",
    component: <Maps />,
    layout: "/admin",
  },
  {
    path: "/notifications",
    name: "Notifications",
    icon: "nc-icon nc-bell-55",
    component: <Notifications />,
    layout: "/admin",
  },
  {
    path: "/user-page",
    name: "User Profile",
    icon: "nc-icon nc-single-02",
    component: <UserPage />,
    layout: "/admin",
  },
  {
    path: "/tables",
    name: "Table List",
    icon: "nc-icon nc-tile-56",
    component: <TableList />,
    layout: "/admin",
  },
  {
    path: "/typography",
    name: "Typography",
    icon: "nc-icon nc-caps-small",
    component: <Typography />,
    layout: "/admin",
  },
  {
    pro: true,
    path: "/upgrade",
    name: "Upgrade to PRO",
    icon: "nc-icon nc-spaceship",
    component: <UpgradeToPro />,
    layout: "/admin",
  }
];
export default routes;
