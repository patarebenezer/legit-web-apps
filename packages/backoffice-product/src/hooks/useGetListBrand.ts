import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

const useGetListTable = () => {
  const data = useQuery(
    ['list-brand'],
    async () => {
      const filter = {
        group: '',
        status: '',
        search: '',
      };

      const { data: axiosData } = await services.productOnrequestListBrand(
        filter,
      );
      return axiosData;
    },
    { keepPreviousData: true },
  );
  return data;
};

export default useGetListTable;
