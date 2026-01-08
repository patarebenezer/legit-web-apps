import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

const useGetListTransaction = () => {
  const data = useQuery(['transaction-list'], () => {
    return services.productOnrequestListTransaction();
  });
  return data;
};

export default useGetListTransaction;
