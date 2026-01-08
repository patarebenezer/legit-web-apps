import { Istate } from './Model'

const initialState: Istate = {
  filter: {
    unitOfMeasureName: '',
    unitOfMeasureValue: '',
    isBaseUOM: null,
    search: '',
    limit: 20,
    offset: 0
  }
}

export default initialState
