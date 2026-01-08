import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';


const useDeleteHeader = () => {
  const data = useMutation(['delete-disbursement-header'], async(payload : {id : number}) => {
    const {data: axiosData} = await services.deleteHeader(payload);
    return axiosData.result;
  });
  return data;
};

export default useDeleteHeader;