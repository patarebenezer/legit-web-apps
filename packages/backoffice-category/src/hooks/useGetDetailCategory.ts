import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

type IProps = {
  categoryId: number;
};

const useGetDetailBrand = (props: IProps) => {
  const { categoryId } = props;

  const data = useQuery(
    ['detail-brand', categoryId],
    async () => {
      return await services.brandOnrequestDetailCategory(categoryId);
    },
    {
      enabled: categoryId !== -99,
    },
  );
  return data;
};

export default useGetDetailBrand;
