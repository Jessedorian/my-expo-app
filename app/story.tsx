// app/story.tsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function StoryScreen() {
  const router = useRouter();
  const { story = '' } = useLocalSearchParams<{ story?: string }>();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.storyTitle}>Your Bedtime Story</Text>
        <Text style={styles.storyText}>{String(story || '')}</Text>
      </ScrollView>
      <View style={{ height: 12 }} />
      <Button title="Back" onPress={() => router.back()} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  storyTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  storyText: { fontSize: 18, marginTop: 10, lineHeight: 26, textAlign: 'left' },
});
