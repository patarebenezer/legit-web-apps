import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IProsUpdateWidget } from '../types';

const useUpdateWidget = () => {
  const data = useMutation(async (payload: IProsUpdateWidget) => {
    return await services.widgetOnrequestUpdateWidget(payload);
  });
  return data;
};

export default useUpdateWidget;
