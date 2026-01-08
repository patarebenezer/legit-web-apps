import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  id: string
  name: string
}

const useDetailVariantCategory = (props: IProps) => {
  const { id } = props

  const data = useQuery(
    [id],
    async () => {
      const filter = {
        id: id
      }

      const { data: axiosData } = await services.onDetailMenuTag(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useDetailVariantCategory
