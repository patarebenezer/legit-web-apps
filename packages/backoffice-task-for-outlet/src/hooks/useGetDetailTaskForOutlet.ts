import { useQuery } from '@tanstack/react-query'
import * as services from '../services'
import { isEmpty } from 'lodash'

const useGetDetailTaskForOutlet = (props: string) => {
  const data = useQuery(
    ['detail-taskoutlet', props],
    () => {
      return services.getDetailTaskForOutlet(props)
    },
    {
      refetchOnWindowFocus: false,
      enabled: !isEmpty(props),
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailTaskForOutlet
