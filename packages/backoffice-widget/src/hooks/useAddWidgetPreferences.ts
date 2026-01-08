import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsAddWidgetPreferences } from '../types';

const useAddWidgetPreferences = () => {
  const data = useMutation(async (payload: IPropsAddWidgetPreferences) => {
    return await services.widgetOnrequestAddPreferences(payload);
  });
  return data;
};

export default useAddWidgetPreferences;
