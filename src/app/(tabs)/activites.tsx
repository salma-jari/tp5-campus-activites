import { useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { CarteActivites } from '../../components/CarteActivites';
import { activites } from '../../data/activites';


export default function ListeActivites() {

  const { filtre } = useLocalSearchParams();

const activitesAffichees = filtre === 'disponibles'
  ? activites.filter(a => a.capacite - a.inscrits > 0)
  : activites;
  return (
    <View style={styles.container}>
      <Text style={styles.soustitre}>Liste des activités</Text>

      <FlatList
    data={activitesAffichees}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (
  <CarteActivites activite={item} /> )}
contentContainerStyle={styles.liste}  />
      </View>);}

const styles = StyleSheet.create({
  container: {flex: 1,padding: 20,backgroundColor: '#C9C2E3'},
 titre: {fontSize: 18,fontWeight: 'bold',marginBottom: 10},
liste: { paddingBottom: 22 },
soustitre: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#00235C',
    marginBottom: 20,
    textAlign: 'center',
  },
});