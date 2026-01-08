import cookie from 'js-cookie';
import CryptoJS from 'crypto-js';

const SECRET_KEY = 'abc#$afjh';

export function encrypt(text: string) {
  const crypted = CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
  return crypted;
}

export function decrypt(text: string) {
  const bytes = CryptoJS.AES.decrypt(text, SECRET_KEY);
  const originalText = bytes.toString(CryptoJS.enc.Utf8);

  return originalText;
}

/**
 * cookie helper methods
 */

export const setCookie = (key: string, value: string) => {
  cookie.set(key, value, {
    expires: 1,
    path: '/',
  });
};

export const removeCookie = (key: string) => {
  cookie.remove(key, {
    expires: 1,
  });
};

export const getCookie = (key: string) => {
  return getCookieFromBrowser(key);
};

export const getCookieFromBrowser = (key: string) => {
  return cookie.get(key);
};

export const getCookieFromServer = (key: string, req: any) => {
  if (!req.headers.cookie) {
    return undefined;
  }
  const rawCookie = req.headers.cookie
    .split(';')
    .find((c: any) => c.trim().startsWith(`${key}=`));
  if (!rawCookie) {
    return undefined;
  }
  return rawCookie.split('=')[1];
};
