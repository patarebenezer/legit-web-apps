export interface IPayloadAuthOnRequestToken {
  type: string
  payload: {
    captcha: string
  }
}
