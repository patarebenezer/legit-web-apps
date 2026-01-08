export type IListGR = {
  site_ref: string
  po_num: string
  po_date: string
  whse_code: string
  whse_name: string
  vendor_code: string
  vendor_name: string
  dataGR: IListGRDetail[]
  dataBgHist: IListGRSended[]
}

export type IListGRDetail = {
  po_line: string
  item_code: string
  qty: string
  receivedate: string
}

export type IListGRSended = {
  req_user: string
  sub_date: string
  report_out_path: string
}

export type FormSearchGRType = {
  site_code: string
  po_num: string
}

export type IListSite = {
  site_code: string
  site_name: string
}

export type IApiResponseListSite = {
  result: IListSite[]
}
