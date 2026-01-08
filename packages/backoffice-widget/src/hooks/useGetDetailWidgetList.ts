import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

type IProps = {
  widgetDetailId: number;
};

const useGetDetailWidgetList = (props: IProps) => {
  const { widgetDetailId } = props;
  const data = useQuery(
    ['detail-list-table-widget'],
    () => {
      return services.widgetOnrequestListWidgetTableDetail(widgetDetailId);
    },
    {
      enabled: widgetDetailId !== -99,
    },
  );
  return data;
};

export default useGetDetailWidgetList;
