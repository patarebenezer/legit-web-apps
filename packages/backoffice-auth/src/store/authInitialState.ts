import { IStateAuth } from '../types';

const initialState: IStateAuth = {
  userData: {
    userId: '',
    email: '',
    isEmailVerified: false,
    mobilePhoneNumber: '',
    isMobilePhoneNumberVerified: false,
    name: '',
    dob: '',
    deviceId: '',
  },
  token: {
    refresh_token: '',
    token_type: '',
    access_token: '',
    expires_in: 0,
    error_description: 'null',
    error: 'null',
  },
  action: '',
  isLogin: false,
};

export default initialState;
