export type ApiCallback = {
  message: string;
  status: number;
};

export enum API_RESPONSE_CODE {
  SUCCESS = 200,
  MULTIPLE_CHOICES = 300,
  UNAUTHORIZE = 401,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500,
  BAD_REQUEST = 400
};

export enum API_MESSAGE_DESC {
  TOKEN_EXPAIRED_MESSAGE_DESC = 'The access token is invalid or has expired'
};