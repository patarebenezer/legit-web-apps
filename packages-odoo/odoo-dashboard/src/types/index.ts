// type for baseresponse
export type IListData = {
  name_trx: string
  send: number
  persen_send: number
  not_send: number
  persen_not_send: number
  total: number
}

export type baseResponseType = {
  code: number
  message: string
  success: boolean
  data1: IListData[]
  data2: IListData[]
}

export type baseParams = {
  dateFrom?: string
  dateTo?: string
  isFetch?: boolean
}

export type totalData = {
  total?: number
  send?: number
  notSend?: number
}

export type IListColumn = {
  name_trx: string
  total: number
  send: number
  not_send: number
}
