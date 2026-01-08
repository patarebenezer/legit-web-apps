import { Istate } from './Model';

const initialState: Istate = {
  filter: {
    name: '',
    brandId: null,
    brand: '',
    outletId: null,
    outlet: '',
    categoryId: null,
    category: '',
    isActive: true,
    search: '',
    longitude: null,
    latitude: null,
    limit: 20,
    offset: 0,
  },
};

export default initialState;
