import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

type IProps = {
  widgetId: number;
};

const useGetWidgetList = (props: IProps) => {
  const { widgetId } = props;
  const data = useQuery(['list-table-widget'], () => {
    return services.widgetOnrequestListWidgetTable(widgetId);
  });
  return data;
};

export default useGetWidgetList;
