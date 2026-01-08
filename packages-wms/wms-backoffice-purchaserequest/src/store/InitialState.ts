import { Istate } from './Model'

const initialState: Istate = {
  filter: {
    additionalInfo: '',
    masterWarehouseName: '',
    purchaseRequestStatus: '',
    originMasterWarehouseName: '',
    purchaseRequestCode: '',
    purchaseRequestDate: '',
    search: '',
    limit: 20,
    offset: 0
  }
}

export default initialState
