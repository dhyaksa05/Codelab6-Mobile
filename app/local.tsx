// 1.1 IMPORT SECTION
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Notifications from 'expo-notifications';
import { scheduleFiveSecondNotification } from '../module6/code1';
import { startMissionWithReminder, completeMissionAndCancelAlert } from '../module6/code2';

// 1.0 NOTIFICATION HANDLER CONFIG
// This instructs the OS on what to do when a notification arrives while the app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

async function ensurePermission(): Promise<boolean> {
  const { status } = await Notifications.getPermissionsAsync();
  if (status === 'granted') return true;
  const res = await Notifications.requestPermissionsAsync();
  if (res.status !== 'granted') {
    Alert.alert('Permission Denied', 'Aktifkan izin notifikasi dulu.');
    return false;
  }
  return true;
}

export default function LocalScreen() {
  const [lastId, setLastId] = useState<string | null>(null);

  // Instan: trigger null -> langsung muncul
  const sendInstant = async () => {
    if (!(await ensurePermission())) return;
    const id = await Notifications.scheduleNotificationAsync({
      content: { title: 'Instant Alert ⚡', body: 'Notifikasi instan!', data: { screen: '/push' } },
      trigger: null,
    });
    setLastId(id);
  };

  // Tertunda: 5 detik (tap-nya diarahkan ke /push untuk tes Codelab 3)
  const sendDelayed = async () => {
    if (!(await ensurePermission())) return;
    const id = await Notifications.scheduleNotificationAsync({
      content: { title: 'Delayed Alert ⏱️', body: 'Muncul 5 detik kemudian.', data: { screen: '/push' } },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 5 },
    });
    setLastId(id);
  };

  // Codelab 1
  const sendDaily = async () => {
    if (!(await ensurePermission())) return;
    await scheduleFiveSecondNotification();
    Alert.alert('Codelab 1', 'Alarm harian jam 12:00 dijadwalkan.');
  };

  // Codelab 2
  const startMission = async () => {
    if (!(await ensurePermission())) return;
    await startMissionWithReminder();
    Alert.alert('Codelab 2', 'Misi dimulai, pengingat 30 menit dijadwalkan.');
  };
  const completeMission = async () => {
    await completeMissionAndCancelAlert();
    Alert.alert('Mission Accomplished', 'Alarm dibatalkan.');
  };

  const cancelLast = async () => {
    if (!lastId) return Alert.alert('Belum ada', 'Belum ada notifikasi terjadwal terakhir.');
    await Notifications.cancelScheduledNotificationAsync(lastId);
    setLastId(null);
    Alert.alert('Mission Aborted', 'Scheduled reminder has been canceled!');
  };

  const clearAll = async () => {
    await Notifications.cancelAllScheduledNotificationsAsync();
    await Notifications.dismissAllNotificationsAsync();
    Alert.alert('Tray Cleared', 'All reminders have been wiped clean.');
  };

  const Btn = ({ label, onPress }: { label: string; onPress: () => void }) => (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Local & Scheduled</Text>
      <Text style={styles.info}>Last ID: {lastId ?? '-'}</Text>

      <Btn label="Instant Notification" onPress={sendInstant} />
      <Btn label="Delayed (5 detik)" onPress={sendDelayed} />
      <Btn label="Codelab 1: Daily 12:00" onPress={sendDaily} />
      <Btn label="Codelab 2: Start Mission (30 menit)" onPress={startMission} />
      <Btn label="Codelab 2: Complete & Cancel Alert" onPress={completeMission} />
      <Btn label="Cancel Last Scheduled" onPress={cancelLast} />
      <Btn label="Clear All" onPress={clearAll} />
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 64, gap: 12 },
  title: { color: '#fafafa', fontSize: 24, fontWeight: '800', textAlign: 'center' },
  info: { color: '#a1a1aa', textAlign: 'center', marginBottom: 8 },
  button: { backgroundColor: '#27272a', padding: 16, borderRadius: 12 },
  buttonText: { color: '#fafafa', textAlign: 'center', fontWeight: '600' },
});
