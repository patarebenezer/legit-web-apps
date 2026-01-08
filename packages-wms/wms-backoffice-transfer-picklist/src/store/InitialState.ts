import { Istate } from './Model'

const initialState: Istate = {
  filter: {
    group: '',
    status: '',
    limit: 20,
    page: 0
  },
  selectedProduct: {
    productId: 0,
    masterProductId: 0,
    productName: '',
    productCode: '',
    productInventoryId: '',
    unitOfMeasure: '',
    qtyRequest: 0,
    qtyPicked: 0,
    qtyPick: 0,
    qtyAvailable: 0
  }
}

export default initialState
