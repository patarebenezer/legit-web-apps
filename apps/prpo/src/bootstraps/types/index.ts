export interface IStep1 {
  name: string
  token: string
}
export interface IStep2 {
  name: string
  phoneNumber: string
  token: string
  status: string
}
export interface IStep3 {
  name: string
  status: boolean
  token: string
}
export interface IStep4 {
  name: string
  fullname: string
  email: string
  dateOfBirth: string
  pin?: string
}
