import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

const useMasterCoa = () => {
  const data: any = useQuery(['master-coa'], () => {
    return services.getMasterCoa();
  });
  return data;
};

export default useMasterCoa;
