import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

const useGetListCategoryVariant = () => {
  const data = useQuery(['list-category-variant'], () => {
    return services.variantOnrequestListCategoryVariant();
  });
  return data;
};

export default useGetListCategoryVariant;
