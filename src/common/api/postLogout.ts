import { clearStoredPushToken, readStoredPushToken } from '@/common/storage/pushTokenStorage';
import { apiClient } from './client';

const LOGOUT_PATH = '/auth/logout';

export async function postLogout() {
  const pushToken = readStoredPushToken();
  await apiClient.post(LOGOUT_PATH, pushToken ? { pushToken } : {});
  clearStoredPushToken();
}
