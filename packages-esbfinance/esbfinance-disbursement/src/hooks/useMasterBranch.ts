import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

const useMasterBranch = () => {
  const data: any = useQuery(['master-branch'], () => {
    return services.getMasterBranch();
  });
  return data;
};

export default useMasterBranch;
