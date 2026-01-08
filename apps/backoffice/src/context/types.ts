export type ErrCallbackType = (err: { [key: string]: string }) => void

export type LoginParams = {
  email: string
  password: string
}

export type RegisterParams = {
  email: string
  username: string
  password: string
}

export type UserDataType = {
  id: number
  role: string
  email: string
  fullName: string
  username: string
  password: string
  avatar?: string | null
}

export type AuthValuesType = {
  loading: boolean
  setLoading: (_value: boolean) => void
  logout: () => void
  isInitialized: boolean
  user: UserDataType | null
  setUser: (_value: UserDataType | null) => void
  setIsInitialized: (_value: boolean) => void
  login: (_params: LoginParams, _errorCallback?: ErrCallbackType) => void
  register: (_params: RegisterParams, _errorCallback?: ErrCallbackType) => void
}
