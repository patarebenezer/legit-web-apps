import { IStateAuth } from '../types'

const initialState: IStateAuth = {
  data: {
    refresh_token: '',
    access_token: '',
    expires_at: 0,
    user_id: 0,
    username: '',
    email: '',
    acls: [],
    site_code: ''
  },
  searchColumn: [],
  action: '',
  isLogin: false
}

export default initialState
