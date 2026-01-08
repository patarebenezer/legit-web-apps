import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsAddWidget } from '../types';

const useAddBrand = () => {
  const data = useMutation(async (payload: IPropsAddWidget) => {
    return await services.widgetOnrequestAdd(payload);
  });
  return data;
};

export default useAddBrand;
