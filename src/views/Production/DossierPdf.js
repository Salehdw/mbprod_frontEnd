import React from 'react';
import { Page, Text, View, Document, StyleSheet, PDFDownloadLink } from '@react-pdf/renderer';

// Styles pour le PDF
const styles = StyleSheet.create({
  page: {
    padding: 30,
  },
  title: {
    fontSize: 20,
    marginBottom: 10,
  },
  section: {
    marginBottom: 10,
  },
  table: {
    display: "table",
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  tableRow: {
    flexDirection: "row",
  },
  tableCol: {
    width: "25%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  tableCell: {
    margin: 5,
    fontSize: 10,
  }
});

// Composant PDF
const DossierPdf = ({ selectedFact }) => (

    <Document>
    <Page style={styles.page}>
      {selectedFact ? (
        <>
          <Text style={styles.title}>Dossier de Production</Text>
          {selectedFact.devis && selectedFact.devis.map((dev, index) => (
            <View key={index}>
              <View style={styles.section}>
                <Text>N° Devis: {dev.id}</Text>
                <Text>Désignation du devis : {dev.designation}</Text>
                <Text>Type de produit: {dev.produit.designation}</Text>
                <Text>Quantité : {dev.nbreExple} exemplaire(s)</Text>
                <Text>Liasse: {dev.liasse ? "Oui" : "Non"}</Text>
                <Text>Recto-Verso: {dev.rectoVerso ? "Oui" : "Non"}</Text>
              </View>
              {dev.documentParts && dev.documentParts.map((doc, dx) => (
                <View key={dx}>
                  <Text style={styles.section}>Document Parts</Text>
                  <View style={styles.table}>
                    <View style={styles.tableRow}>
                      <View style={styles.tableCol}><Text style={styles.tableCell}>Type</Text></View>
                      <View style={styles.tableCol}><Text style={styles.tableCell}>Format Fini</Text></View>
                      <View style={styles.tableCol}><Text style={styles.tableCell}>Colorimétrie</Text></View>
                      <View style={styles.tableCol}><Text style={styles.tableCell}>Nombre de page</Text></View>
                    </View>
                    <View style={styles.tableRow}>
                      <View style={styles.tableCol}><Text style={styles.tableCell}>{doc.type}</Text></View>
                      <View style={styles.tableCol}><Text style={styles.tableCell}>{doc.format}</Text></View>
                      <View style={styles.tableCol}><Text style={styles.tableCell}>{doc.colorimetrie}</Text></View>
                      <View style={styles.tableCol}><Text style={styles.tableCell}>{doc.nbrePage}</Text></View>
                    </View>
                  </View>
                </View>
              ))}
              <Text style={styles.section}>Papier</Text>
              {dev.papier && (
                <View style={styles.tableRow}>
                  <Text>Type du Papier: {dev.papier.typePapier.type}</Text>
                  <Text>Grammage: {dev.papier.grammage.gramme}</Text>
                  <Text>Couleur: {dev.papier.couleur.nom}</Text>
                </View>
              )}
            </View>
          ))}
        </>
      ) : (
        <Text>La facture n'existe pas</Text>
      )}
    </Page>
    <PDFDownloadLink document={<DossierPdf selectedFact={selectedFact} />} fileName="dossier_de_production.pdf">
        {({ blob, url, loading, error }) => (loading ? 'Chargement...' : 'Télécharger le PDF')}
    </PDFDownloadLink>
  </Document>
);

export default DossierPdf;
