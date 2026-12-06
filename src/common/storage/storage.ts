import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';
import { createMMKV } from 'react-native-mmkv';
import { StateStorage } from 'zustand/middleware';

const STORAGE_ID = 'quickbites-secure-storage';
const ENCRYPTION_KEY_NAME = 'storage-encryption-key';
const ENCRYPTION_KEY_LENGTH = 16;
const KEY_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

function generateEncryptionKey() {
  const randomBytes = Crypto.getRandomBytes(ENCRYPTION_KEY_LENGTH);
  return Array.from(randomBytes, (byte) => KEY_ALPHABET[byte % KEY_ALPHABET.length]).join('');
}

function readOrCreateEncryptionKey() {
  const savedKey = SecureStore.getItem(ENCRYPTION_KEY_NAME);
  if (savedKey) return savedKey;
  const newKey = generateEncryptionKey();
  SecureStore.setItem(ENCRYPTION_KEY_NAME, newKey);
  return newKey;
}

export const storage = createMMKV({
  id: STORAGE_ID,
  encryptionKey: readOrCreateEncryptionKey(),
});

export const zustandStorage: StateStorage = {
  setItem: (key: string, value: string) => storage.set(key, value),
  getItem: (key: string) => storage.getString(key) ?? null,
  removeItem: (key: string) => storage.remove(key),
};
