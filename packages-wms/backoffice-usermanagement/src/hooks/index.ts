import { useQuery, useMutation } from '@tanstack/react-query'
import * as services from '../services/index'
import type {
  IPayloadAccess,
  IPayloadMutateAccess,
  IPayloadMutateRole,
  UserParams,
  CreateUserOffice,
  UpdateUserOffice,
  InquireListBrandV2Request,
  InquireListOutletV2Request,
  IPropsGetListBrand
} from '../types'

export const useGetListAccess = (payload: IPayloadAccess) => {
  const { limit, orderBy, pageIndex, search = '', sortBy = 'asc', code, name, status } = payload
  return useQuery(['get-list-access', limit, orderBy, pageIndex, search, sortBy, code, name, status], async () => {
    return await services.getListAccess({ ...payload, search: search !== '' ? search : undefined })
  })
}

export const useGetAllAccess = () => {
  return useQuery(['get-all-access'], async () => {
    return await services.getAllListAccess()
  })
}

export const useAddAccess = () => {
  return useMutation(async (payload: IPayloadMutateAccess) => await services.addAccess(payload))
}

export const useGetDetailAccess = (id: string) => {
  return useQuery(['get-detail-access', id], async () => {
    return await services.getDetailAccess(id)
  })
}

export const useUpdateAccess = () => {
  return useMutation(async (params: IPayloadMutateAccess & { id: string }) => {
    const { id, ...payload } = params
    return await services.updateAccess(id, payload)
  })
}

export const useDeleteAccess = () => {
  return useMutation(async (id: string) => await services.deleteAccess(id))
}

// roles

export const useGetListRoles = (payload: IPayloadAccess) => {
  const { limit, orderBy, pageIndex, search = '', sortBy = 'asc', name, status } = payload
  return useQuery(['get-list-roles', limit, orderBy, pageIndex, search, sortBy, name, status], async () => {
    return await services.getListRoles({ ...payload, search: search !== '' ? search : undefined })
  })
}

export const useGetAllRoles = () => {
  return useQuery(['get-all-roles'], async () => {
    return await services.getAllListRoles()
  })
}

export const useAddRole = () => {
  return useMutation(async (payload: IPayloadMutateRole) => await services.addRole(payload))
}

export const useGetDetailRole = (id: string) => {
  return useQuery(['get-detail-role', id], async () => {
    return await services.getDetailRole(id)
  })
}

export const useUpdateRole = () => {
  return useMutation(async (params: IPayloadMutateRole & { id: string }) => {
    const { id, ...payload } = params
    return await services.updateRole(id, payload)
  })
}

export const useDeleteRole = () => {
  return useMutation(async (id: string) => await services.deleteRole(id))
}

export const useGetDropdownWarehouse = () => {
  return useQuery(['get-dropdown-warehouse'], async () => {
    return await services.getDropdownWarehouse()
  })
}

export const useGetDropdownBrand = () => {
  const payload: IPropsGetListBrand = {
    group: '',
    status: '',
    search: ''
  }
  return useQuery(['get-dropdown-brand'], async () => {
    return await services.getDropdownBrand(payload)
  })
}

export const useGetDropdownOutlet = (props: any) => {
  const { brandIds } = props

  return useQuery(['get-dropdown-outlet', brandIds], async () => {
    return await services.getDropdownOutlet({ brandIds })
  })
}

export const useCheckExistingRole = (roleName: string) => {
  return useQuery(
    ['check-existing-role', roleName],
    async () => {
      const payload = {
        roleName,
        roleId: ''
      }
      return await services.checkExistingRole(payload)
    },
    { enabled: Boolean(roleName) }
  )
}

// User

export const useGetListBackofficeUser = (payload: UserParams) => {
  const {
    limit,
    orderBy = 'createdAt',
    pageIndex,
    roleIds,
    search,
    dob,
    gender,
    sortBy = 'asc',
    mobilePhoneNumber,
    status,
    roleName,
    userCode,
    userFullName,
    warehouseCode,
    outletName
  } = payload

  return useQuery(
    [
      'get-list-backoffice-user',
      limit,
      orderBy,
      dob,
      search,
      gender,
      mobilePhoneNumber,
      pageIndex,
      roleIds,
      roleName,
      sortBy,
      status,
      userCode,
      userFullName,
      warehouseCode,
      outletName
    ],
    async () => {
      return await services.getListUserOffice(payload)
    }
  )
}

export const useGetDetailUserBackoffice = (id: string) => {
  return useQuery(['get-detail-backofficeUser', id], async () => {
    return await services.getDetailUserOffice(id)
  })
}

export const useAddUserBackoffice = () => {
  return useMutation(async (payload: CreateUserOffice) => await services.createUserOffice(payload))
}

export const useUpdateUserBackoffice = () => {
  return useMutation(async (params: UpdateUserOffice & { id: string }) => {
    const { id, ...payload } = params
    return await services.updateUserOffice(id, payload)
  })
}

export const useGetListBrandV2 = () => {
  const payload: InquireListBrandV2Request = {
    group: '',
    groups: [],
    status: 'active',
    search: '',
    limit: 1000,
    page: 0
  }
  return useQuery(['get-list-brand-V2'], async () => {
    return await services.getDropdownBrandV2(payload)
  })
}

export const useGetListOutletV2 = (brandIds: Array<number>) => {
  const payload: InquireListOutletV2Request = {
    brandIds,
    groups: [],
    pageIndex: 0,
    pageSize: 1000
  }
  return useQuery(['get-list-outlet-V2'], async () => {
    return await services.getDropdownOutletV2(payload)
  })
}
