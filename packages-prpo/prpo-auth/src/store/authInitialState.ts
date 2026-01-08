import { IStateAuth } from '../types'

const initialState: IStateAuth = {
  userData: {
    user_id: null,
    user_name: '',
    user_fullname: '',
    user_email: '',
    user_role: '',
    token: '',
    dept_code: '',
    user_auth_object: [],
    user_menu: [],
    multitab: [],
    user_whse: {
      default_site_code: '',
      default_whse_code: '',
      whse_list: []
    }
  },
  token: {
    refresh_token: '',
    token_type: '',
    access_token: '',
    expires_in: 0,
    error_description: 'null',
    error: 'null'
  },
  action: '',
  rfq_token: {
    token: '',
    key: ''
  },
  isLogin: false
}

export default initialState
