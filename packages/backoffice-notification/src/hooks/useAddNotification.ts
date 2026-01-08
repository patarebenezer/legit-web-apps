import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index'
import { IPropsAddNotification } from 'src/types';

const useAddNotification = () => {
    const data = useMutation(async (payload: IPropsAddNotification) => {
        return await services.notificationOnRequestAddNotification(payload)
    })
    return data
}

export default useAddNotification
