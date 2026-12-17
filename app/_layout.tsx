// 1.1 IMPORT SECTION
import React, { useEffect, useRef } from 'react';
import { Stack, useRouter } from 'expo-router';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

// 1.2 CONFIGURE FOREGROUND BEHAVIOR (MANDATORY)
if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

// CODELAB 3: DISPATCHER TAKTIS
// Notification -> Response -> Payload (data) -> screen -> Router
// Dipakai di 2 tempat: cold start & saat banner diketuk (background/foreground).
function routeToMissionScreen(
  router: ReturnType<typeof useRouter>,
  data: Record<string, unknown> | null | undefined
) {
  const screen = data?.screen;

  // Payload valid: string tidak kosong dan diawali "/" -> pindah ke screen tujuan
  if (typeof screen === 'string' && screen.startsWith('/')) {
    console.log('Routing to:', screen);
    router.push(screen as any);
    return;
  }

  // Tujuan tidak ditentukan / tidak valid -> kembali ke layar beranda
  console.log('No valid screen in payload, fallback to Home');
  router.push('/' as any);
}

export default function RootLayout() {
  const router = useRouter();
  const notificationListener = useRef<Notifications.Subscription | null>(null);
  const responseListener = useRef<Notifications.Subscription | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    // 2.1 COLD START HANDLER (App opened from killed state by tapping notification)
    Notifications.getLastNotificationResponseAsync().then((response) => {
      if (!response) return;
      const data = response.notification.request.content.data;
      console.log('App launched from killed state by notification:', data);
      routeToMissionScreen(router, data);
    });

    // 2.2 FOREGROUND LISTENER (Alert arrived while user is active in app)
    notificationListener.current = Notifications.addNotificationReceivedListener((notification) => {
      console.log('Foreground notification received:', notification.request.content);
    });

    // 2.3 RESPONSE LISTENER (User tapped banner in system tray)
    responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
      const data = response.notification.request.content.data;
      console.log('Notification tapped with payload:', data);
      routeToMissionScreen(router, data);
    });

    // 2.4 CLEANUP SUBSCRIPTIONS (Prevent memory leaks)
    return () => {
      notificationListener.current?.remove();
      responseListener.current?.remove();
    };
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#09090b' } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="local" />
      <Stack.Screen name="push" />
    </Stack>
  );
}
