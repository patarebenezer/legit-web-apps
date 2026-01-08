import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

const useMasterCostCenter = () => {
  const data: any = useQuery(['master-cost-center'], () => {
    return services.getMasterCostCenter();
  });
  return data;
};

export default useMasterCostCenter;
