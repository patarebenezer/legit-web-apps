import { useMutation } from "@tanstack/react-query";
import * as services from '../service/index'
import { IPropsAddNotification } from "src/types";

type IProps = {
    notificationId: string
}

const useUpdateNotification = (props: IProps) => {
    const data = useMutation(async (payload: IPropsAddNotification) => {
        return await services.notificationOnRequestUpdateDetailNotification(payload, props.notificationId)
    })
    return data
}

export default useUpdateNotification
