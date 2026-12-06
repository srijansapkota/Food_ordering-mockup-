import useAuthStore from '@/common/storage/useAuthStore';
import { Href, Redirect, Stack, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import Toast, { toastRef } from '@/common/ui/Toast';
import '../../global.css'
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '../../config/queryClient';
import { useReleaseStoredPushToken } from '@/features/notification/hooks/useReleaseStoredPushToken';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const user = useAuthStore((state) => state.user);
  const segments = useSegments();
  useReleaseStoredPushToken();

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  const isLoggedIn = user !== null;
  const isAdmin = user?.role === 'admin';
  const inAuthGroup = segments[0] === '(auth)';
  const inAdminGroup = segments[0] === '(admin)';

  if (!isLoggedIn && !inAuthGroup) return <Redirect href="/(auth)/login" />;
  if (isLoggedIn && inAuthGroup) return <Redirect href={(isAdmin ? '/(admin)' : '/(customer)') as Href} />;
  if (isLoggedIn && isAdmin && !inAdminGroup) return <Redirect href="/(admin)" />;
  if (isLoggedIn && !isAdmin && inAdminGroup) return <Redirect href={'/(customer)' as Href} />;

  return (
    <QueryClientProvider client={queryClient}>
      <Stack>
        <Stack.Screen name="(customer)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(admin)" options={{ headerShown: false }} />
      </Stack>
      <Toast ref={toastRef} />
    </QueryClientProvider>
  );
}
