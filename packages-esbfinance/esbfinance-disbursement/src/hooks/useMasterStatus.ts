import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

const useMasterStatus = () => {
  const data: any = useQuery(['master-status'], () => {
    return services.getMasterStatus();
  });
  return data;
};

export default useMasterStatus;
