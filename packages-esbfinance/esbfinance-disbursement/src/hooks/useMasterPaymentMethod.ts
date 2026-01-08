import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

const useMasterPaymentMethod = () => {
  const data: any = useQuery(['master-payment-method'], () => {
    return services.getMasterPaymentMethod();
  });
  return data;
};

export default useMasterPaymentMethod;
