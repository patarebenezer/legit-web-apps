import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

const useGetListGroup = () => {
  const data = useQuery(['list-group'], () => {
    return services.outletOnrequestListBrandGroup();
  });
  return data;
};

export default useGetListGroup;
