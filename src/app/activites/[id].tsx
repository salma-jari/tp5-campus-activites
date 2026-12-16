import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';
export default function DetailActivites() {
const { id } = useLocalSearchParams<{ id?: string }>();
const router = useRouter();
const activite = activites.find((element) => element.id === id);
function revenir() {
if (router.canGoBack()) router.back();
else router.replace('/activites');}
if (!activite) {
return (
<View style={styles.page}>
<Text style={styles.titre}>Service introuvable</Text>
<Text style={styles.texte}>Identifiant non reconnu : {id ?? 'absent'}</Text>
<Pressable onPress={revenir} style={styles.bouton}>
<Text style={styles.boutonTexte}>Retour aux activites</Text>
</Pressable>
</View>);}
return (
<View style={styles.page}>
<Text style={styles.titre}>{activite.nom}</Text>
<Text style={styles.texte}>capacite  : {activite.capacite}</Text>
<Text style={styles.texte}>inscrits : {activite.inscrits}</Text>
<Text style={styles.texte}> Places Restants :{activite.restants}</Text>
<Text style={styles.texte}> Lieu :{activite.lieu}</Text>
<Text style={styles.texte}> Description :{activite.description}</Text>

<Pressable onPress={revenir} style={styles.bouton}>
<Text style={styles.boutonTexte}>Retour</Text>
</Pressable>
</View>);}
const styles = StyleSheet.create({
page: { flex: 1, padding: 24, gap: 16, backgroundColor:  '#C9C2E3' },
titre: { fontSize: 24, fontWeight: 'bold', color: '#00235C' },
texte: { fontSize: 16, color: 'black' },
bouton: { padding: 14, borderRadius: 10, marginTop: 18, backgroundColor: '#5A3B8C' },
boutonTexte: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
});