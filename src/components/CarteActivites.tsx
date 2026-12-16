import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { activite } from '../data/activites';

type Props = {
  activite: activite;
};

export function CarteActivites({ activite }: Props) {
  return (
  <Link
  href={{ pathname: '/activites/[id]', params: { id: activite.id } }}
    asChild
    >
     <Pressable style={styles.carte}>
  <View style={styles.carte}>
  <Text style={styles.nom}>{activite.nom}</Text>
    
<Text>Places restantes : {activite.restants}</Text>

 <Text>
  Statut : {activite.restants === 0 ? 'Complet' : 'Ouvert'}
</Text>
   <Text>Catégorie : {activite.categorie}</Text>
  </View>
</Pressable>
 </Link>
  );
}

const styles = StyleSheet.create({
  carte: {backgroundColor: '#F2F7FD',padding: 16,marginBottom: 12,borderRadius: 12,
  borderWidth: 1,borderColor: '#BED1EB' },
  nom: {fontSize: 18, fontWeight: 'bold',color: '#00235C'},
  texte: {fontSize: 15, color: '#4C5360', marginTop: 5},
  action: {fontSize: 14,color: '#003796',marginTop: 9,fontWeight: 'bold'},
});
