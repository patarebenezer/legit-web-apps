import { Istate } from './Model'

const initialState: Istate = {
  filter: {
    limit: 10,
    pageIndex: 0,
    search: '',
    productId: ''
  }
}

export default initialState
