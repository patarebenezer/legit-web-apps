import { STORAGE_KEYS } from "./key";

export const setStorage = (key: STORAGE_KEYS, data: any) => {
  const dataString = JSON.stringify(data);
  localStorage.setItem(key, dataString);
};

export const getStorage = (key: STORAGE_KEYS) => {
  if (typeof window !== "undefined") {
    const dataString = localStorage.getItem(key);
    const data = JSON.parse(dataString ?? 'null');

    return data;
  }
};

export const removeStorage = (key: STORAGE_KEYS) => {
  localStorage.removeItem(key);
};

export const removeAllStorage = () => {
  localStorage.clear();
};