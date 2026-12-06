import { storage } from './storage';

const PUSH_TOKEN_KEY = 'push-token';

export const readStoredPushToken = () => storage.getString(PUSH_TOKEN_KEY);

export const storePushToken = (pushToken: string) => storage.set(PUSH_TOKEN_KEY, pushToken);

export const clearStoredPushToken = () => storage.remove(PUSH_TOKEN_KEY);
