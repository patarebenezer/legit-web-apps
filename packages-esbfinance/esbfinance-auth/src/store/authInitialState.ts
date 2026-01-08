import { IStateAuth } from '../types';

const initialState: IStateAuth = {
  userData: {
    userid: null,
    username: '',
    userfullname: '',
    useremail: '',
    usertype: '',
    token: '',
    dept_code: '',
    role_id: ''
  },
  listMenu: [],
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
