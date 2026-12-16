import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function OngletsLayout() {
  return (
<Tabs
screenOptions={{
tabBarActiveTintColor: '#003796',
tabBarInactiveTintColor: '#999999',

tabBarStyle: {backgroundColor: '#FFFFFF',height: 70,paddingBottom: 10,
paddingTop: 8,borderTopWidth: 0,elevation: 8},

tabBarLabelStyle: {fontSize: 12,fontWeight: '600'},

tabBarIconStyle: {marginTop: -40},

headerStyle: {backgroundColor: '#2A1E4D'},

headerTintColor: '#ffffff'}}>
<Tabs.Screen
name="index"
options={{
 title: 'Accueil',
 tabBarIcon: () => (<Text style={{ fontSize: 21 }}>🏠</Text> ) }} />

<Tabs.Screen
name="activites"
options={{
 title: 'Activités',
 tabBarIcon: () => ( <Text style={{ fontSize: 21 }}>🗓️</Text> ) }} />

<Tabs.Screen name="infos"
options={{
title: 'Infos',
 tabBarIcon: () => (<Text style={{ fontSize: 21 }}>ⓘ</Text>)}}/>
    </Tabs>);
}