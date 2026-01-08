import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

type IProps = {
  brandId: number;
};

const useGetDetailBrand = (props: IProps) => {
  const { brandId } = props;

  const data = useQuery(
    ['brand-detail-brand', brandId], // format brand-table-data it namaModule-table-listData
    async () => {
      return await services.brandOnrequestDetailBrandGroup(brandId);
    },
    {
      enabled: brandId !== -99,
    },
  );
  return data;
};

export default useGetDetailBrand;
