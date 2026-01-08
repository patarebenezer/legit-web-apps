import { Istate } from './Model';

const initialState: Istate = {
  filter: {
    categoryId: null,
    categoryGeneral: '',
    status: '',
    search: '',
    limit: 10,
    page: 0,
  },
};

export default initialState;
