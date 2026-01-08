import { useQuery } from "@tanstack/react-query";
import { IPropsDetailNotificationID } from "src/types";
import * as services from '../service/index'

const useGetDetailNotification = (props: IPropsDetailNotificationID) => {
    const { notificationId } = props

    const data = useQuery(
        ['notification-detail', notificationId],
        async () => {
            return await services.notificationOnRequestDetailNotification({ notificationId })
        },
        {
            enabled: notificationId !== '-99'
        },
    )
    return data;
}

export default useGetDetailNotification
