import { useQuery } from '@tanstack/react-query';
import * as utils from '@esbfinance/utils';

const useGetListMenu = () => {
  const data = useQuery<any>(
    [
      'list-menu-data'
    ],
    async () => {
      const { data } = await utils.HttpClient.get('/api/menu/lists');
      return data.result;
    },
    { keepPreviousData: true },
  );
  return data;
};

export default useGetListMenu;
