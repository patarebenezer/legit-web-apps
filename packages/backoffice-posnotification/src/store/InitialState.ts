import { Istate } from './Model'

const initialState: Istate = {
  filter: {
    id: '',
    name: '',
    startDate: '',
    endDate: '',
    status: '',
    outletCount: 0,
    search: '',
    limit: 20,
    offset: 0
  }
}

export default initialState
