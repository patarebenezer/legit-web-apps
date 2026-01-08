export interface IStateAuth {
  userData: UserData
  token: Token
  action: string
  isLogin: boolean
  rfq_token: RfqToken
}

export interface UserData {
  user_id: number | null
  user_name: string
  user_fullname: string
  user_email: string
  user_role: string
  token: string
  dept_code: string
  user_auth_object: any
  user_menu: any
  user_whse: UserWhse
  multitab: any
}

export interface UserWhse {
  default_site_code: string
  default_whse_code: string
  whse_list: any
}

export interface Token {
  refresh_token: string
  token_type: string
  access_token: string
  expires_in: number
  error_description: string
  error: string
}

export interface IToken {
  token: string
}

export interface RfqToken {
  token: string
  key: string
}
