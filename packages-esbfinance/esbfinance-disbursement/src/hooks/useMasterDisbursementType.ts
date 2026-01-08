import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

const useMasterDisbursementType = () => {
  const data: any = useQuery(['master-disbursement-type'], () => {
    return services.getMasterDisbursementType();
  });
  return data;
};

export default useMasterDisbursementType;
