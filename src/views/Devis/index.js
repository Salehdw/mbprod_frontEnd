import React from 'react'
import ListDevis from "./ListDevis";
import {Card,CardHeader,CardBody,CardTitle,Table, Button } from "reactstrap";
import { useNavigate, Link} from 'react-router-dom';

function Devis() {
    
    const navigate = useNavigate();

    const handleCreateDevis = () => {
      navigate('/FormDevis');
    };

  return (
    <div className="content"> 
        <Card>
              <CardHeader>
                <Link to="/admin/devis/formDevis">
                  <Button className="btn-round" color="primary">
                          Créer un devis
                  </Button>
                </Link>
                <CardTitle tag="h4">Liste des devis</CardTitle>
                <ListDevis />
              </CardHeader>
              <CardBody>

              </CardBody>
            </Card>
    </div>
  )
}

export default Devis