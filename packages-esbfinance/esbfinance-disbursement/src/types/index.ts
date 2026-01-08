export type IFormParamsUser = {
  username: string
  userfullname: string
  useremail: string
  dept_code: string
  role_id: string
}

export type IFormValuesHeader = {
  id?: number | undefined
  ms_branch_: string
  ms_disbursement_type_: string
  doc_date: string
  payment_method: string
  additional_information: string
  total_amount: number | string
  ms_status_: string | number
  status: boolean
  notes?: string
  user?: IFormParamsUser
}

export type IFormValuesDetail = {
  id?: number
  ms_branch_branch_id?: string
  header_id_?: number
  coa_id_: string
  cost_center_id_: string | null
  amount: string
  description: string
  status: boolean
  user?: IFormParamsUser
  branch_id: string
  jenis_pengeluaran_id?: string
}

export interface IDetailAttachment {
  coa_id_: string
  ms_branch_branch_id: string
  file: any[]
}

export type IAddFormAttachment = {
  username: string
  userfullname: string
  dept_code: string
  useremail: string
  status: boolean
  id: number
  detailAttachment: IDetailAttachment[]
}

export type IFormAttachment = {
  id?: number
  file: any[]
}

export type IEditFormAttachment = {
  detailAttachment: IFormAttachment[]
}

export type IFormValuesDetailSubmit = {
  listDetail: IFormValuesDetail[]
}

export type IFormValuesDetailSubmitUpdate = {
  listDetail: IFormValuesDetail[]
  updateDetail: IFormValuesDetail[]
}

export type IListDisbursement = {
  id: number
  type_name: string
  doc_date: string
  additional_information: string
  total_amount: number
  status_name: string
  created_by: IFormParamsUser
  status: boolean
  generate: number
  notes: string
}

export type IListHistoryDisbursement = {
  header_id: number
  description: string
  processed_by: IFormParamsUser
  process_date: string
}

export type IListSaveAttachment = {
  username: string
  userfullname: string
  useremail: string
  dept_code: string
  role_id?: string
  status: boolean
  header_id: number
  file_group: string
  detail_id: number[]
  file?: string[]
}

export type IListSaveDetail = {
  header_id_: number
  id: number
  user: IFormParamsUser
  branch_id: string
  jenis_pengeluaran_id: number
  cost_center_id_: string
  amount: number
  description: string
  status: boolean
}

export type IListUpdateGenerate = {
  id: number | undefined
  generate: number
  user: IFormParamsUser
}

export type IListUpdateNotes = {
  id: number | undefined
  notes: string
  ms_status_?: number
  user: IFormParamsUser
}

export type IListDeleteAttachment = {
  id: number
  header_id: number
  user: IFormParamsUser
}
