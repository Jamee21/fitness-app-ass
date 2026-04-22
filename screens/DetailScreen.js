import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function DetailScreen({ route }) {
  const { exercise } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <View style={styles.imageContainer}>
  <Image source={exercise.image} style={styles.image} />
</View>

      <Text style={styles.title}>{exercise.name}</Text>
      <Text style={styles.category}>{exercise.category}</Text>

      <Text style={styles.detail}>{exercise.detail}</Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center'
  },

  // ✅ SAME STYLE FOR ALL IMAGES
  imageContainer: {
  width: '100%',
  height: 250,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#f5f5f5',
  borderRadius: 15,
  marginBottom: 20,

  // Shadow
  elevation: 5,
  shadowColor: '#000',
  shadowOpacity: 0.2,
  shadowRadius: 5,
},

image: {
  width: '80%',
  height: '80%',
  resizeMode: 'contain',
},

  title: {
    fontSize: 24,
    fontWeight: 'bold'
  },

  category: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 10
  },

  detail: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center'
  }
});