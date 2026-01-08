import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

type IProps = {
  preferenceId: number;
};

const useGetDetailPreferences = (props: IProps) => {
  const { preferenceId } = props;

  const data = useQuery(
    ['detail-brand', preferenceId],
    async () => {
      return await services.preferencesOnrequestDetail(preferenceId);
    },
    {
      enabled: preferenceId !== -99,
    },
  );
  return data;
};

export default useGetDetailPreferences;
