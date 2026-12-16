import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function Accueil() {

const Nbractivite = activites.length;
const NbrActiviteComple = activites.filter( a => a.capacite - a.inscrits === 0).length;
 
const totalPlaces = activites.reduce((somme, a) => somme + (a.capacite - a.inscrits),0);
const NbrActiviteDisponibles = activites.filter( a => a.capacite - a.inscrits > 0).length;
  return (
    <View style={styles.page}>
   <Text style={styles.titre}>Campus Activités</Text>
  
   <View>
  <Text>Nombre total d'activités : {Nbractivite}</Text>
  <Text>Activités complètes : {NbrActiviteComple}</Text>
  <Text>Activités disponibles : {NbrActiviteDisponibles}</Text>
  <Text>Total des places restantes : {totalPlaces}</Text>
</View>

 <Link href="/activites" asChild>
    <Pressable style={styles.bouton}>
      <Text style={styles.boutonTexte}>Voir les activités</Text>
      </Pressable>
      </Link>

   <Link
  href={{ pathname: '/activites', params: { filtre: 'disponibles' } }}
  asChild >
  <Pressable style={styles.bouton}>
    <Text style={styles.boutonTexte}>Ateliers disponibles</Text>
  </Pressable>
</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {flex: 1,padding: 24, backgroundColor : '#C9C2E3',justifyContent: 'center',gap: 18 },
  titre: {fontSize: 40,fontWeight: 'bold', color: '#0E0B1D' },
  texte: {fontSize: 16, color: '#5D6B6B' },
  bouton: {backgroundColor: '#5A3B8C',padding: 15,borderRadius: 12},
  boutonTexte: { color: 'white',textAlign: 'center', fontWeight: 'bold' },
});