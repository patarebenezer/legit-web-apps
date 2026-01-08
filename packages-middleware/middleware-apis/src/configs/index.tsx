import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { helpers, storage, STORAGE_KEYS } from '@middleware/utils';
import {
  API_RESPONSE_CODE,
  API_MESSAGE_DESC,
  UsersType
} from '@middleware/types';
import { getRefreshTokenApi } from './implementation';
import { notification } from '@middleware/utils';

const interceptors: AxiosRequestConfig = {
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  },
  responseType: 'json'
};

export const httpClient = axios.create({
  ...interceptors,
  baseURL: process.env.NEXT_PUBLIC_BASE_URL
});

export const httpClientBasic = axios.create({
  ...interceptors,
  baseURL: process.env.NEXT_PUBLIC_BASE_URL
});

httpClientBasic.interceptors.response.use(async response => {
  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.log('response >>> ', response);
  }
  return Promise.resolve(response.data);
});

httpClient.interceptors.request.use(request => {
  const token: UsersType.AuthTokenType | null = storage.getStorage(
    STORAGE_KEYS.AUTH_TOKEN
  );
  const accessToken = token?.access_token;

  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.log('request >>> ', request);
  }

  if (accessToken) {
    request.headers['Authorization'] = 'Bearer ' + accessToken;
  }

  return request;
});

httpClient.interceptors.response.use(
  async response => {
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.log('response >>> ', response);
    }

    if (response?.data?.status >= API_RESPONSE_CODE.MULTIPLE_CHOICES) {
      return Promise.reject(response.data);
    }

    return Promise.resolve(response.data);
  },
  async (
    error: AxiosError<
      | any
      | {
          error: string;
          error_description: string;
        }
    >
  ) => {
    const accessToken: UsersType.AuthTokenType | null = storage.getStorage(
      STORAGE_KEYS.AUTH_TOKEN
    );
    const userData: UsersType.UserData | null = storage.getStorage(
      STORAGE_KEYS.USER_DATA
    );
    const config = error.config;

    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.log('response >>> ', error.message);
    }

    if (
      (error?.response?.status === API_RESPONSE_CODE.UNAUTHORIZE &&
        accessToken?.access_token) ||
      error?.response?.data?.error_description ===
        API_MESSAGE_DESC.TOKEN_EXPAIRED_MESSAGE_DESC
    ) {
      try {
        const payload = {
          username: userData?.username || '',
          refreshToken: accessToken?.refresh_token || ''
        };

        const response = await getRefreshTokenApi(payload);
        if (helpers.isApiSuccess(response.status)) {
          storage.setStorage(STORAGE_KEYS.AUTH_TOKEN, response.payload.token);
          httpClient.defaults.headers.common['Authorization'] =
            'Bearer ' + response.payload.token.access_token;
          return await httpClient.call(
            undefined,
            config?.url as string,
            config
          );
        }
      } catch (err) {
        notification({
          type: 'error',
          text: 'The access token is invalid'
        });
        storage.removeAllStorage();
        setTimeout(() => {
          window.location.href = '/';
        }, 2000);
        return Promise.reject({});
      }
    }

    return Promise.reject(error);
  }
);
