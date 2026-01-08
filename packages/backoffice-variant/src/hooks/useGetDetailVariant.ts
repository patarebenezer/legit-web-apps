import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

type IProps = {
  variantId: number;
};

const useGetDetailVariant = (props: IProps) => {
  const { variantId } = props;

  const data = useQuery(
    ['detail-variant', variantId],
    async () => {
      return await services.variantOnrequestDetailVariant(variantId);
    },
    {
      enabled: variantId !== -99,
    },
  );
  return data;
};

export default useGetDetailVariant;
