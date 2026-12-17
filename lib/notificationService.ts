import { Platform } from 'react-native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';

// 3.2 CHECK HARDWARE & CONFIGURE ANDROID NOTIFICATION CHANNEL
export async function setupDeviceAndChannel(): Promise<boolean> {
  // STEP 1: PHYSICAL HARDWARE CHECK
  if (!Device.isDevice) {
    alert("Must use a physical device for Remote Push Notifications! Emulators won't generate valid tokens.");
    return false;
  }

  // STEP 2: ANDROID NOTIFICATION CHANNEL CONFIGURATION (Android 8.0+)
  if (Platform.OS === 'android') {
    try {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'General Tactical Notifications',
        importance: Notifications.AndroidImportance.MAX, // Pops banner with sound & vibration
        vibrationPattern: [0, 250, 250, 250],
      });
    } catch (error) {
      // Jangan hentikan alur: channel gagal dibuat tidak boleh memblokir izin & token
      console.warn('Failed to set notification channel:', error);
    }
  }

  return true;
}

// 3.3 PERMISSION GATEKEEPER & TOKEN ACQUISITION
export async function fetchDevicePushToken(): Promise<string | null> {
  // STEP 3: REQUEST USER PERMISSIONS
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  // Prompt native permission dialog if not yet granted
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  // Abort if the user rejected permissions
  if (finalStatus !== 'granted') {
    alert("Permission Denied: You won't receive live tactical dispatches from HQ!");
    return null;
  }

  // STEP 4: FETCH EXPONENT PUSH TOKEN
  try {
    const projectId =
      Constants?.expoConfig?.extra?.eas?.projectId ??
      Constants?.easConfig?.projectId;

    const pushTokenData = await Notifications.getExpoPushTokenAsync(
      projectId ? { projectId } : undefined
    );

    const token = pushTokenData.data;
    console.log('Your Device Push Token:', token);
    return token;
  } catch (error) {
    console.error('Failed to obtain push token:', error);
    return null;
  }
}

// Gabungan 4 langkah: cek device -> channel -> izin -> token
export async function registerForPushNotificationsAsync(): Promise<string | null> {
  const ready = await setupDeviceAndChannel();
  if (!ready) return null;
  return fetchDevicePushToken();
}