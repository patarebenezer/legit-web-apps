import { Istate } from './Model'

const initialState: Istate = {
  dataHeader: {
    id: null,
    ms_branch_: '',
    ms_disbursement_type_: '',
    doc_date: '',
    payment_method: '',
    additional_information: '',
    total_amount: null,
    ms_status_: '',
    status: false
  },
  dataDetail: {
    ms_branch_branch_id: '',
    jenis_pengeluaran_id: '',
    header_id_: null,
    coa_id_: '',
    cost_center_id_: '',
    amount: null,
    description: '',
    status: false
  }
}

export default initialState
