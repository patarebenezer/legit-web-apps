import { Istate } from './Model';

const initialState: Istate = {
  filter: {
    variantCatName: '',
    variantName: '',
    isActive: null,
    search: '',
    limit: 20,
    offset: 0,
  },
};

export default initialState;
