import { StyleSheet, Text, View } from 'react-native';
export default function Informations() {
return (
<View style={styles.page}>
<Text style={styles.titre}>À propos</Text>
<Text style={styles.texte}>CampusActvites -- FSA Ouarzazate</Text>
<Text style={styles.texte}>Projet pédagogique IAIL S5</Text>
<Text style={styles.note}>Toutes les données sont locales.</Text>
</View>
);
}
const styles = StyleSheet.create({
page: { flex: 1, padding: 24, gap: 14 , backgroundColor : '#C9C3E3'},
titre: { fontSize: 23, color: '#00235C', fontWeight: 'bold'},
texte: { fontSize: 16, color: '#4C5360'},
note: { marginTop: 10, color: '#003796'},
});
