// storage/mmkvStorage.js
import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV();

// ✅ Set a value
export const setItem = (key, value) => {
  if (typeof value === 'object') {
    storage.set(key, JSON.stringify(value));
  } else {
    storage.set(key, value);
  }
};

// ✅ Get a value
export const getItem = (key) => {
  const value = storage.getString(key);
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
};

// ✅ Remove a value
export const removeItem = (key) => {
  storage.delete(key);
};

// ✅ Clear all values
export const clearAll = () => {
  storage.clearAll();
};
