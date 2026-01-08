import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

const useGetListOutlet = () => {
  const data = useQuery(
    ['list-outlet'],
    async () => {
      const filter = {
        outletName: '',
        brandName: '',
        brandGroup: '',
        city: '',
      };

      const { data: axiosData } = await services.productOnrequestListOutlet(
        filter,
      );
      return axiosData;
    },
    { keepPreviousData: true },
  );
  return data;
};

export default useGetListOutlet;
