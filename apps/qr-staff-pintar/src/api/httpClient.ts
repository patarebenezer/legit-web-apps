import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { httpAuth } from './httpHelpers';

const interceptors: AxiosRequestConfig = {
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Authorization: `Basic ${httpAuth.HTTP_BASIC_AUTH}`
  },
  responseType: 'json'
};

export const httpClient = axios.create({
  ...interceptors,
  baseURL: process.env.NEXT_PUBLIC_BASE_URL
});

httpClient.interceptors.request.use((request) => {
  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.log('request >>> ', request);
  }
  return request;
});

httpClient.interceptors.response.use(
  async (response) => {
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.log('response >>> ', response);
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
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.log('response >>> ', error.message);
    }

    return Promise.reject(error);
  }
);
