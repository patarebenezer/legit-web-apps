import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

const useGetListCategory = () => {
  const data = useQuery(['preferences-list-category'], () => {
    return services.preferencesOnrequestListCategory();
  });
  return data;
};

export default useGetListCategory;
