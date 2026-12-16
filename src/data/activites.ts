export type activite = {
  id: string;
  nom: string;
  categorie: string;
  capacite: number;
  inscrits: number;
  restants: number;
  lieu: string;
  description: string;
};
export const activites: activite[] = [
  { id: "a1",nom: "Atelier Expo",categorie: "Atelier",capacite: 12,inscrits: 9,
  restants: 3,lieu: "Salle P1",description: "Atelier pratique pour découvrir Expo et React Native."},

  { id: "a2",nom: "Initiation Git",categorie: "Programmation",capacite: 18,inscrits: 18,restants: 0,
  lieu: "Salle P2",description: "Introduction à Git et à la gestion des versions des projets."},

{id: "a3",nom: "Conférence IA",categorie: "Conférence",capacite: 60,inscrits: 45,restants: 15,
 lieu: "Amphi A",description: "Présentation des concepts et des applications de l'intelligence artificielle."},

  {id: "a4",nom: "Visite laboratoire",categorie: "Découverte",capacite: 15,inscrits: 12,restants: 3,
  lieu: "Amphi B",description: "Découverte des équipements et des activités du laboratoire."},

  {id: "a5",nom: "UX mobile",categorie: "Design",capacite: 20,inscrits: 11,restants: 9,lieu: "Amphi C",
    description: "Découverte des principes de conception d'interfaces mobiles."},

  {id: "a6",nom: "Forum stages",categorie: "Atelier",capacite: 80,inscrits: 70,restants: 10,lieu: "Amphi S",
  description: "Rencontre et échanges autour des stages et des opportunités professionnelles."},
];
