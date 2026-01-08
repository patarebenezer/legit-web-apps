import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsUpdatePreferences } from '../types';

const useUpdatePreferences = () => {
  const data = useMutation(async (payload: IPropsUpdatePreferences) => {
    return await services.preferencesOnrequestUpdate(payload);
  });
  return data;
};

export default useUpdatePreferences;
