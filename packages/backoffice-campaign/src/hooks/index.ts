import { useQuery, useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import { TGetCampaignListParams, TCampaign } from 'src/types'

export const useGetListCampaign = (params: TGetCampaignListParams) => {
  return useQuery(
    ['campaign-list-table', params.search, params.limit, params.pageIndex],
    async () => {
      return await services.getListCampaign(params)
    },
    {
      refetchOnWindowFocus: false
    }
  )
}

export const useGetCampaign = (campaignId: string) => {
  return useQuery(
    [campaignId],
    async () => {
      return await services.getCampaign(campaignId)
    },
    {
      refetchOnWindowFocus: false
    }
  )
}

export const useAddCampaign = () => {
  return useMutation(async (payload: TCampaign) => {
    return await services.addCampaign(payload)
  })
}

export const useUpdateCampaign = (campaignId: string) => {
  return useMutation(async (payload: TCampaign) => {
    return await services.editCampaign(campaignId, payload)
  })
}

//
export const useGetListBrand = () => {
  return useQuery(
    ['campaign-brand-dropdown'],
    async () => {
      return await services.getListBrands()
    },
    {
      refetchOnWindowFocus: false
    }
  )
}

export const useGetListCustomerGroup = () => {
  return useQuery(
    ['campaign-customer-group-dropdown'],
    async () => {
      return await services.getListCustomerGroup()
    },
    {
      refetchOnWindowFocus: false
    }
  )
}

export const useGetListTier = () => {
  return useQuery(
    ['campaign-tier-dropdown'],
    async () => {
      return await services.getListTier()
    },
    {
      refetchOnWindowFocus: false
    }
  )
}

export const useImageUploader = () => {
  const data = useMutation(async (payload: any) => {
    return await services.imageUploader(payload)
  })
  return data
}

export const useValidatePath = (path: string, queryParams: string = '') => {
  return useQuery(
    [path, queryParams],
    async () => {
      return await services.validatePath(path, queryParams)
    },
    {
      refetchOnWindowFocus: false,
      enabled: false
    }
  )
}
