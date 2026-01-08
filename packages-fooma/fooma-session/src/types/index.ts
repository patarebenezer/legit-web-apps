export interface IErrorParse {
  status: number
  message: string
}

export interface IPayloadCreateSession {
  deviceId: string
  isFetching: boolean
}

export interface IPayloadGetListDineInVariant {
  productId: string
}
