import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tactical HQ 🛰️</Text>
      <Text style={styles.subtitle}>Modul 6 - Push Notification</Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/local')}>
        <Text style={styles.buttonText}>Local & Scheduled Notifications</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/push')}>
        <Text style={styles.buttonText}>Remote Push & Token</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 14 },
  title: { color: '#fafafa', fontSize: 28, fontWeight: '800', textAlign: 'center' },
  subtitle: { color: '#a1a1aa', textAlign: 'center', marginBottom: 24 },
  button: { backgroundColor: '#27272a', padding: 16, borderRadius: 12 },
  buttonText: { color: '#fafafa', textAlign: 'center', fontWeight: '600' },
});
