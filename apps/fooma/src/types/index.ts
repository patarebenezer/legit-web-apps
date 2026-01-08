export interface IErrorParse {
  status: number
  message: string
}

export interface IPayloadCreateSession {
  deviceId: string | undefined
}

export interface IPayloadGetListDineInVariant {
  productId: string
}
