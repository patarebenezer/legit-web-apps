import { ApiCallback } from './ApiType';

export type LoginParamsType = {
  username: string;
  password: string;
};

export type RefreshTokenParamsType = {
  username: string;
  refreshToken: string;
};

export type InquireListUserParamsType = {
  q: string;
  limit: number;
  offset: number;
  roleId?: string;
  orderBy: string;
};

export type RegisterUserParamsType = {
  username: string;
  userFullName: string;
  backofficeRoleId: string;
  email: string;
  password: string;
  listOutletId: number[];
};

export type InquireUserDetailParamsType = {
  id: number;
};

export type UpdateUserParamsType = {
  id: number;
  username: string;
  userFullName: string;
  backofficeRoleId: string;
  email: string;
  password?: string;
  listOutletId: number[];
};

export type DeleteUserParamsType = {
  id: number;
};

export type AuthTokenType = {
  access_token: string;
  error: string | null;
  error_description: string | null;
  expires_in: number;
  refresh_token: string;
  token_type: string;
};

export type LoginData = {
  userFullName: string;
  username: string;
  listModuleAccess: string[];
  listOutletId: number[];
  token: AuthTokenType;
};

export type UserData = Partial<LoginData>;

export type UserBackofficeData = {
  id: number;
  username: string;
  userFullName: string;
  roleName: string;
};

export type InquireListUserPayload = {
  data?: UserBackofficeData[];
  totalRecords: number;
  totalRecordsFiltered: number;
};

export type OutletByUserType = {
  id: number;
  name: string;
  code: string;
  brandName: string;
};

export type InquireUserDetailPayload = {
  id: number;
  username: string;
  userFullName: string;
  email: string;
  roleId: string;
  companyCodes: string[];
  outlets: OutletByUserType[];
};

export interface LoginResponseType extends ApiCallback {
  payload: LoginData;
}

export interface RefreshTokenResponseType extends ApiCallback {
  payload: {
    token: AuthTokenType;
  };
}

export interface InquireListUserResponseType extends ApiCallback {
  payload: InquireListUserPayload;
}

export interface RegisterUserResponseType extends ApiCallback {
  payload: any;
}

export interface InquireUserDetailResponseType extends ApiCallback {
  payload: InquireUserDetailPayload;
}

export interface UpdateUserResponseType extends ApiCallback {
  payload: any;
}

export interface DeleteUserResponseType extends ApiCallback {
  payload: any;
}
