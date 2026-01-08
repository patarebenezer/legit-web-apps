import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsAddDetailWidget } from '../types';

const useAddDetailWidget = () => {
  const data = useMutation(async (payload: IPropsAddDetailWidget) => {
    return await services.widgetOnrequestAddDetail(payload);
  });
  return data;
};

export default useAddDetailWidget;
