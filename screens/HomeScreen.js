import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();

  const [search, setSearch] = useState('');
  const [exerciseName, setExerciseName] = useState('');
  const [category, setCategory] = useState('');
  const [showForm, setShowForm] = useState(false);

  const [exercises, setExercises] = useState([
    {
      id: '1',
      name: 'Push Ups',
      category: 'Chest',
      image: require('../assets/pushup.png'),
      detail: `Push-ups are a basic bodyweight exercise mainly targeting the chest, shoulders, and triceps.
You start in a plank position, lower your body toward the ground, and push back up.
They help build upper body strength and improve core stability.`,
      completed: false
    },
    {
      id: '2',
      name: 'Squats',
      category: 'Legs',
      image: require('../assets/squat.png'),
      detail: `Squats focus on the lower body, especially the thighs (quadriceps), hamstrings, and glutes.
You bend your knees and lower your hips as if sitting on a chair, then return to standing.
They improve leg strength, balance, and mobility.`,
      completed: false
    },
    {
      id: '3',
      name: 'Pull Ups',
      category: 'Back',
      image: require('../assets/pullup.png'),
      detail: `Pull-ups are an upper body exercise where you pull your body up using a bar.
They mainly target the back (lats), shoulders, and biceps.
This exercise is great for building strong back muscles and grip strength.`,
      completed: false
    },
    {
      id: '4',
      name: 'Bench Press',
      category: 'Chest',
      image: require('../assets/benchpress.png'),
      detail: `Bench press is a weight training exercise performed lying on a bench.
You push a barbell or dumbbells upward from your chest.
It targets the chest, shoulders, and triceps, and builds upper body strength.`,
      completed: false
    },
    {
      id: '5',
      name: 'Deadlift',
      category: 'Back',
      image: require('../assets/deadlift.png'),
      detail: `Deadlift is a full-body strength exercise where you lift a barbell from the ground to hip level.
It mainly works the back, glutes, hamstrings, and core.
It helps improve overall strength, posture, and lifting power.`,
      completed: false
    },
    {
      id: '6',
      name: 'Plank',
      category: 'Core',
      image: require('../assets/plank.png'),
      detail: `Plank is a core-strengthening exercise where you hold your body in a straight line.
It targets the abs, back, and shoulders.
It improves stability, posture, and endurance.`,
      completed: false
    },
    {
      id: '7',
      name: 'Burpees',
      category: 'Full Body',
      image: require('../assets/burpees.png'),
      detail: `Burpees are a full-body exercise that combines a squat, push-up, and jump.
They are great for cardio and strength training.
Burpees improve endurance, burn calories, and increase overall fitness.`,
      completed: false
    }
  ]);

  // ✅ Toggle Complete
  const toggleComplete = (id) => {
    const updatedExercises = exercises.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setExercises(updatedExercises);
  };

  // ✅ Check if all completed
  const allCompleted =
    exercises.length > 0 && exercises.every(item => item.completed);

  const addExercise = () => {
    if (exerciseName === '' || category === '') return;

    const newExercise = {
      id: Date.now().toString(),
      name: exerciseName,
      category: category,
      image: require('../assets/pushup.png'),
      detail: 'Custom exercise',
      completed: false
    };

    setExercises([...exercises, newExercise]);
    setExerciseName('');
    setCategory('');
    setShowForm(false);
  };

  const filteredExercises = exercises.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>

      <TextInput
        style={styles.search}
        placeholder="Search Exercise..."
        value={search}
        onChangeText={setSearch}
      />

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => setShowForm(!showForm)}
      >
        <Text style={styles.btnText}>
          {showForm ? 'Close' : '+ Add Exercise'}
        </Text>
      </TouchableOpacity>

      {showForm && (
        <View style={styles.form}>
          <TextInput
            placeholder="Exercise Name"
            style={styles.input}
            value={exerciseName}
            onChangeText={setExerciseName}
          />
          <TextInput
            placeholder="Category"
            style={styles.input}
            value={category}
            onChangeText={setCategory}
          />

          <TouchableOpacity style={styles.saveBtn} onPress={addExercise}>
            <Text style={{ color: '#fff' }}>Save</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.card,
              item.completed && styles.completedCard
            ]}
            onPress={() => navigation.navigate('Detail', { exercise: item })}
          >
            <Text
              style={[
                styles.title,
                item.completed && styles.completedText
              ]}
            >
              {item.name}
            </Text>

            <Text>{item.category}</Text>

            <TouchableOpacity
              style={styles.completeBtn}
              onPress={() => toggleComplete(item.id)}
            >
              <Text style={{ color: '#ffffff' }}>
                {item.completed ? 'Completed ✅' : 'Mark Complete'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />

      {/* 🎉 Show Quote when all completed */}
      {allCompleted && (
        <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>
            “Take care of your body—it’s the only place you have to live.
            Every workout is an investment in a stronger, healthier you.”
          </Text>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },

  search: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10
  },

  addBtn: {
    backgroundColor: 'green',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10
  },

  btnText: {
    color: '#fff',
    fontWeight: 'bold'
  },

  form: {
    backgroundColor: '#eeeeee7d',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10
  },

  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    marginBottom: 8
  },

  saveBtn: {
    backgroundColor: 'blue',
    padding: 10,
    alignItems: 'center',
    borderRadius: 8
  },

  card: {
    backgroundColor: '#f2f2f2',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },

  title: {
    fontWeight: 'bold',
    fontSize: 16
  },

  completeBtn: {
    marginTop: 10,
    backgroundColor: 'purple',
    padding: 8,
    borderRadius: 8,
    alignItems: 'center'
  },

  completedCard: {
    backgroundColor: '#d4edda'
  },

  completedText: {
    textDecorationLine: 'line-through',
    color: 'gray'
  },

  quoteBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#fff3cd',
    borderRadius: 10,
    alignItems: 'center'
  },

  quoteText: {
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    color: '#856404'
  }
});