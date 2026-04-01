import * as FileSystem from 'expo-file-system';

import type { StoredUser } from '@/store/user-slice';

const USER_STORAGE_FILE = `${FileSystem.documentDirectory ?? ''}myapp-stored-user.json`;
const WEB_STORAGE_KEY = 'myapp:stored-user';

function getWebStorage() {
  if (typeof globalThis === 'undefined' || !('localStorage' in globalThis)) {
    return null;
  }

  return globalThis.localStorage;
}

export async function loadStoredUserProfile() {
  try {
    if (!FileSystem.documentDirectory) {
      const webStorage = getWebStorage();
      const rawValue = webStorage?.getItem(WEB_STORAGE_KEY);

      if (!rawValue) {
        return null;
      }

      const parsedValue = JSON.parse(rawValue) as StoredUser;

      if (
        typeof parsedValue.firstName !== 'string' ||
        typeof parsedValue.lastName !== 'string' ||
        typeof parsedValue.email !== 'string' ||
        typeof parsedValue.city !== 'string' ||
        typeof parsedValue.bio !== 'string' ||
        typeof parsedValue.updatedAt !== 'string'
      ) {
        webStorage?.removeItem(WEB_STORAGE_KEY);
        return null;
      }

      return parsedValue;
    }

    const fileInfo = await FileSystem.getInfoAsync(USER_STORAGE_FILE);

    if (!fileInfo.exists) {
      return null;
    }

    const rawValue = await FileSystem.readAsStringAsync(USER_STORAGE_FILE);

    if (!rawValue) {
      return null;
    }

    const parsedValue = JSON.parse(rawValue) as StoredUser;

    if (
      typeof parsedValue.firstName !== 'string' ||
      typeof parsedValue.lastName !== 'string' ||
      typeof parsedValue.email !== 'string' ||
      typeof parsedValue.city !== 'string' ||
      typeof parsedValue.bio !== 'string' ||
      typeof parsedValue.updatedAt !== 'string'
    ) {
      await FileSystem.deleteAsync(USER_STORAGE_FILE, { idempotent: true });
      return null;
    }

    return parsedValue;
  } catch {
    if (FileSystem.documentDirectory) {
      await FileSystem.deleteAsync(USER_STORAGE_FILE, { idempotent: true });
    } else {
      getWebStorage()?.removeItem(WEB_STORAGE_KEY);
    }
    return null;
  }
}

export async function saveStoredUserProfile(profile: StoredUser) {
  if (!FileSystem.documentDirectory) {
    const webStorage = getWebStorage();

    if (!webStorage) {
      throw new Error('Local storage directory is not available.');
    }

    webStorage.setItem(WEB_STORAGE_KEY, JSON.stringify(profile));
    return;
  }

  await FileSystem.writeAsStringAsync(USER_STORAGE_FILE, JSON.stringify(profile));
}

export async function removeStoredUserProfile() {
  if (!FileSystem.documentDirectory) {
    getWebStorage()?.removeItem(WEB_STORAGE_KEY);
    return;
  }

  await FileSystem.deleteAsync(USER_STORAGE_FILE, { idempotent: true });
}
