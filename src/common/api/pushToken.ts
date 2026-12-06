import { apiClient } from './client';

const PUSH_TOKEN_PATH = '/users/me/push-token';

export const savePushToken = (pushToken: string) =>
  apiClient.patch(PUSH_TOKEN_PATH, { pushToken });

export const removePushToken = (pushToken: string) =>
  apiClient.delete(PUSH_TOKEN_PATH, { data: { pushToken } });
