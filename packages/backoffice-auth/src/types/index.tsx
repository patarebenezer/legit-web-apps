export interface IStateAuth {
  userData: UserData
  token: Token
  action: string
  isLogin: boolean
}

export interface UserData {
  userId: string
  email: string
  isEmailVerified: boolean
  mobilePhoneNumber: string
  isMobilePhoneNumberVerified: boolean
  name: string
  dob: string
  deviceId: string
  acls?: string[]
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
