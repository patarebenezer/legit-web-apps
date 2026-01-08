import { Istate } from './Model';

const initialState: Istate = {
  filter: {
    widgetType: '',
    position: 0,
    status: 'Active',
    search: '',
    validFrom: '',
    validTo: '',
    limit: 20,
    page: 0,
  },
};

export default initialState;
