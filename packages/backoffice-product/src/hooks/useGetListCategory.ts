import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

const useGetListCategory = () => {
  const data = useQuery(
    ['list-category'],
    async () => {
      const filter = {
        categoryId: null,
        categoryGeneral: '',
        status: '',
        search: '',
      };

      const { data: axiosData } = await services.productOnrequestListCategory(
        filter,
      );
      return axiosData;
    },
    { keepPreviousData: true },
  );
  return data;
};

export default useGetListCategory;
