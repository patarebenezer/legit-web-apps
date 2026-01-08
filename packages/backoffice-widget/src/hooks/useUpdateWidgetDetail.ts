import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IProsUpdateWidgetDetail } from '../types';

const useUpdateWidget = () => {
  const data = useMutation(async (payload: IProsUpdateWidgetDetail) => {
    return await services.widgetOnrequestUpdateWidgetDetail(payload);
  });
  return data;
};

export default useUpdateWidget;
