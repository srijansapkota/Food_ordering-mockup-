import { savePushToken } from '@/common/api/pushToken';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { useEffect } from 'react';
import { Platform } from 'react-native';


const ANDROID_CHANNEL_ID = 'default';
const ANDROID_CHANNEL_NAME = 'Order updates';

async function createAndroidChannel() {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(ANDROID_CHANNEL_ID, {
    name: ANDROID_CHANNEL_NAME,
    importance: Notifications.AndroidImportance.MAX,
  });
}

async function isPermissionGranted() {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

async function fetchExpoPushToken() {
  const projectId = Constants.expoConfig?.extra?.eas?.projectId;
  if (!projectId) throw new Error('Missing extra.eas.projectId in app.json');
  const { data: pushToken } = await Notifications.getExpoPushTokenAsync({ projectId });
  return pushToken;
}

async function registerPushToken() {
  if (!Device.isDevice) return;
  await createAndroidChannel();
  if (!(await isPermissionGranted())) return;
  const pushToken = await fetchExpoPushToken();
  await savePushToken(pushToken);
}

export function usePushTokenRegistration() {
  useEffect(() => {
    registerPushToken().catch((error) => console.warn('Push registration failed', error));
  }, []);
}