import { QueryObserverResult, UseMutationResult } from '@tanstack/react-query'
import { utilActions } from '../../../odoo-utils/src/index'
import {
  IListResponseAccount,
  IListResponseAnalyticAccount,
  IListResponseCompany,
  IListResponseJournal,
  IListResponsePartner,
  IListResponsePaymentTerms,
  IListResponseProduct,
  IListResponseProductCateg,
  IListResponseTax,
  IListResponseUom,
  IListResponseWarehouse
} from 'src/types'

interface IProps {
  params: string
}

interface IProps2 {
  isSyncTrue: () => void
  isSyncFalse: () => void
  params: string
  syncTable: UseMutationResult<any, unknown, IProps, unknown>
  dispatch: any
  refetch: () => Promise<
    QueryObserverResult<
      | IListResponseAccount
      | IListResponseAnalyticAccount
      | IListResponseCompany
      | IListResponseJournal
      | IListResponsePartner
      | IListResponsePaymentTerms
      | IListResponseProduct
      | IListResponseProductCateg
      | IListResponseTax
      | IListResponseUom
      | IListResponseWarehouse,
      unknown
    >
  >
}

const syncDataTable = (props: IProps2) => {
  const { isSyncTrue, isSyncFalse, refetch, dispatch, params, syncTable } = props

  isSyncTrue()
  const payload = {
    params: params
  }
  syncTable.mutate(payload, {
    onSuccess: (data: any) => {
      if (data) {
        dispatch(
          utilActions.UtilsShowAlert({
            type: 'success',
            msg: 'Syncronize successfully'
          })
        )
      }
      isSyncFalse()
      refetch()
    },
    onError(err: any) {
      console.log('err>>response>>submit', err)
      dispatch(
        utilActions.UtilsShowAlert({
          type: 'error',
          msg: 'Syncronize error'
        })
      )
      isSyncFalse()
      refetch()
    }
  })
}

export default syncDataTable
