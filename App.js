import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import { Button, SafeAreaView, ScrollView, StyleSheet, Text, TextInput } from 'react-native';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  const [age, setAge] = React.useState('');
  const [theme, setTheme] = React.useState('');
  const [characters, setCharacters] = React.useState('');
  const [lesson, setLesson] = React.useState('');
  const [funny, setFunny] = React.useState('');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.label}>Age</Text>
        <TextInput
          style={styles.input}
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
          placeholder="Enter child's age"
        />

        <Text style={styles.label}>Theme for the Story</Text>
        <TextInput
          style={styles.input}
          value={theme}
          onChangeText={setTheme}
          placeholder="Enter a theme"
        />

        <Text style={styles.label}>Characters</Text>
        <TextInput
          style={styles.input}
          value={characters}
          onChangeText={setCharacters}
          placeholder="Enter main characters"
        />

        <Text style={styles.label}>Lesson Learned</Text>
        <TextInput
          style={styles.input}
          value={lesson}
          onChangeText={setLesson}
          placeholder="What is the lesson?"
        />

        <Text style={styles.label}>Something Funny</Text>
        <TextInput
          style={styles.input}
          value={funny}
          onChangeText={setFunny}
          placeholder="Something silly/funny"
        />

        <Button
          title="Create Story"
          onPress={() =>
            navigation.navigate('Story', {
              age,
              theme,
              characters,
              lesson,
              funny,
            })
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function StoryScreen({ route }) {
  const { age, theme, characters, lesson, funny } = route.params;

  // ** Story generation logic placeholder **
  const story = `
Once upon a time, for a child aged ${age}, there was a ${theme} adventure! Starring ${characters}. 
They learned that ${lesson}. Along the way, something very funny happened: ${funny}
And everyone lived happily ever after. Good night!`;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.storyTitle}>Your Bedtime Story</Text>
      <Text style={styles.storyText}>{story}</Text>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Create Story" component={HomeScreen} />
        <Stack.Screen name="Story" component={StoryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  input: { borderWidth: 1, borderColor: '#888', marginBottom: 15, borderRadius: 5, padding: 10 },
  label: { fontWeight: 'bold', marginBottom: 5 },
  storyTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  storyText: { fontSize: 18, marginTop: 10, textAlign: 'center' },
});