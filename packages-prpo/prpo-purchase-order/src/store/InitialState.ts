import { Istate } from './Model';

const initialState: Istate = {
  filter: {
    group: '',
    status: '',
    search: '',
    limit: 20,
    page: 0,
  },
};

export default initialState;
