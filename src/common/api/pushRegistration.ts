import {
  clearStoredPushToken,
  readStoredPushToken,
  storePushToken,
} from '@/common/storage/pushTokenStorage';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { removePushToken, savePushToken } from './pushToken';

const ANDROID_CHANNEL_ID = 'default';
const ANDROID_CHANNEL_NAME = 'Order updates';

export class PushPermissionDeniedError extends Error {
  constructor() {
    super('Notification permission was denied');
    this.name = 'PushPermissionDeniedError';
  }
}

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

export async function registerPushToken() {
  if (!Device.isDevice) return;
  await createAndroidChannel();
  if (!(await isPermissionGranted())) throw new PushPermissionDeniedError();
  const pushToken = await fetchExpoPushToken();
  await savePushToken(pushToken);
  storePushToken(pushToken);
}

export async function unregisterPushToken() {
  const pushToken = readStoredPushToken();
  if (!pushToken) return;
  await removePushToken(pushToken);
  clearStoredPushToken();
}
