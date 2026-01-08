export interface Istate {
  dataHeader: {
    id?: number | null
    ms_branch_: string
    ms_disbursement_type_: string
    doc_date: string
    payment_method: string
    additional_information: string
    total_amount: number | null
    ms_status_: string
    status: boolean
  }
  dataDetail: {
    id?: number
    ms_branch_branch_id: string
    jenis_pengeluaran_id: string
    header_id_: number | null
    coa_id_: string
    cost_center_id_: string
    amount: number | null
    description: string
    status: boolean
  }
}
