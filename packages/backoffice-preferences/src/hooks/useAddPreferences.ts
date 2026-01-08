import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsAddPreferences } from '../types';

const useAddPreferences = () => {
  const data = useMutation(async (payload: IPropsAddPreferences) => {
    return await services.preferencesOnrequestAdd(payload);
  });
  return data;
};

export default useAddPreferences;
