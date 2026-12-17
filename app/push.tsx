import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { registerForPushNotificationsAsync } from '../lib/notificationService';

export default function PushScreen() {
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    try {
      const token = await registerForPushNotificationsAsync();
      setExpoPushToken(token);
      if (!token) {
        Alert.alert('Token gagal didapat', 'Cek log Metro untuk detail errornya.');
      }
    } catch (error) {
      console.error('Register failed:', error);
      Alert.alert('Error', String(error));
    } finally {
      setLoading(false);
    }
  };

  const copyToken = async () => {
    if (!expoPushToken) return;
    await Clipboard.setStringAsync(expoPushToken);
    Alert.alert('Copied', 'Token disalin ke clipboard.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Remote Push & Token</Text>

      <Text style={styles.status}>
        Status: {loading ? 'Loading...' : expoPushToken ? 'Registered ✅' : 'Not registered'}
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
        {loading ? <ActivityIndicator color="#fafafa" /> : <Text style={styles.buttonText}>Register for Push</Text>}
      </TouchableOpacity>

      {expoPushToken && (
        <>
          <Text selectable style={styles.token}>{expoPushToken}</Text>
          <TouchableOpacity style={styles.button} onPress={copyToken}>
            <Text style={styles.buttonText}>Salin Token</Text>
          </TouchableOpacity>
          <Text style={styles.hint}>
            Tempel di https://expo.dev/notifications. Data contoh:{'\n'}
            {'{"screen": "/local"}'}
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 14 },
  title: { color: '#fafafa', fontSize: 24, fontWeight: '800', textAlign: 'center' },
  status: { color: '#a1a1aa', textAlign: 'center' },
  token: { color: '#fafafa', backgroundColor: '#18181b', padding: 12, borderRadius: 10 },
  hint: { color: '#71717a', textAlign: 'center', fontSize: 12 },
  button: { backgroundColor: '#27272a', padding: 16, borderRadius: 12 },
  buttonText: { color: '#fafafa', textAlign: 'center', fontWeight: '600' },
});