// app/index.tsx
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import * as React from 'react';
import { ActivityIndicator, Button, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const API_PATH = '/generate'; // or '/generate-story'

function getDevBaseUrl(): string | null {
  const extra: any =
    (Constants.expoConfig as any)?.extra ||
    (Constants.manifest as any)?.extra ||
    {};
  if (extra.EXPO_PUBLIC_API_URL) return String(extra.EXPO_PUBLIC_API_URL);

  const hostUri =
    (Constants as any).expoConfig?.hostUri ||
    (Constants as any).manifest2?.extra?.expoClient?.hostUri ||
    (Constants as any).manifest?.hostUri;
  if (!hostUri) return null;
  const host = String(hostUri).split(':')[0];
  return `http://${host}:3001`;
}

export default function HomeScreen() {
  const router = useRouter();
  const [age, setAge] = React.useState('4');
  const [theme, setTheme] = React.useState('squirrels and socks');
  const [characters, setCharacters] = React.useState('Cooper, Abby, Bo');
  const [lesson, setLesson] = React.useState('sharing and speaking kindly');
  const [funny, setFunny] = React.useState('yes');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const onSubmit = async () => {
    setLoading(true);
    setError(null);

    const baseUrl = getDevBaseUrl();
    if (!baseUrl) {
      setError('No API URL detected. Set EXPO_PUBLIC_API_URL or run on same LAN.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${baseUrl}${API_PATH}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ age, theme, characters, lesson, funny }),
      });
      if (!res.ok) throw new Error(`API ${res.status}`);
      const data = await res.json();

      // Navigate and pass the story directly
      router.push({
        pathname: '/story',
        params: { story: String(data.story || '') },
      });
    } catch (e: any) {
      setError(`Could not reach API (${e?.message || 'unknown error'})`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <Text style={styles.h1}>Bedtime Story Generator</Text>

        {!!error && <Text style={{ color: '#b00020', marginBottom: 10 }}>{error}</Text>}

        <Text style={styles.label}>Child age</Text>
        <TextInput style={styles.input} value={age} onChangeText={setAge} keyboardType="number-pad" />

        <Text style={styles.label}>Theme</Text>
        <TextInput style={styles.input} value={theme} onChangeText={setTheme} />

        <Text style={styles.label}>Characters</Text>
        <TextInput style={styles.input} value={characters} onChangeText={setCharacters} />

        <Text style={styles.label}>Lesson</Text>
        <TextInput style={styles.input} value={lesson} onChangeText={setLesson} />

        <Text style={styles.label}>Funny?</Text>
        <TextInput style={styles.input} value={funny} onChangeText={setFunny} placeholder="yes/no" />

        <View style={{ height: 10 }} />
        {loading ? (
          <View style={{ alignItems: 'center' }}>
            <ActivityIndicator />
            <Text style={{ marginTop: 8 }}>Generating…</Text>
          </View>
        ) : (
          <Button title="Generate Story" onPress={onSubmit} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  h1: { fontSize: 24, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#888', marginBottom: 15, borderRadius: 8, padding: 12 },
  label: { fontWeight: 'bold', marginBottom: 6 },
});
