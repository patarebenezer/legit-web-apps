import { Istate } from './Model'

const initialState: Istate = {
  filter: {
    warehouseTypeLocation: '',
    warehouseTypeName: '',
    search: '',
    limit: 20,
    offset: 0
  }
}

export default initialState
