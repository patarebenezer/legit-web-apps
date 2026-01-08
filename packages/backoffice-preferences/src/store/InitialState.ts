import { Istate } from './Model';

const initialState: Istate = {
  filter: {
    preferenceId: null,
    category: '',
    preferenceItem: '',
    search: '',
    limit: 20,
    page: 0,
  },
};

export default initialState;
