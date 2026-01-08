import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const AuthSlice = createSlice({
  name: 'ESBFINANCE-DISBURSEMENT',
  initialState,
  reducers: {
    setDataHeader: (state, action) => {
      return {
        ...state,
        dataHeader: action.payload,
        action: action.type
      }
    },
    setDataDetail: (state, action) => {
      return {
        ...state,
        dataDetail: action.payload,
        action: action.type
      }
    },
    resetData: (state, action) => {
      return {
        ...state,
        dataHeader: {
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
          jenis_pengeluaran_id: '',
          ms_branch_branch_id: '',
          header_id_: null,
          coa_id_: '',
          cost_center_id_: '',
          amount: null,
          description: '',
          status: false
        },
        action: action.type
      }
    }
  }
})

export const { name, actions, reducer } = AuthSlice
