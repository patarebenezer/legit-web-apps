export interface IPropsListVariant {
  search: string
  pageSize: number
  pageIndex: number
}

export type IListVariant = {
  variantId: number
  variantName: string
  variantPrice?: number
  isActive: boolean
  variantExternalId: string
  variantShortName: string
  createdBy?: string
  createdDatetime?: string
  updatedBy?: string
  updatedDatetime?: string
}

export type IApiResponse = {
  data: Array<IListVariant>
  meta: {
    totalRowCount: number
  }
  totalData: number
  pageSize: number
  pageIndex: number
}

export interface IPropsAddVariant {
  variantExternalId: string
  variantName: string
  variantShortName: string
  inventoryLevelType?: INVENTORY_LEVEL_TYPE
  inventoryThreshold?: number
}

export type IPropsUpdateVariant = {
  variantId?: number
  variantExternalId: string
  variantName: string
  variantShortName: string
  isActive: boolean
  inventoryLevelType?: INVENTORY_LEVEL_TYPE
  inventoryThreshold?: number
}

export type IPropsDeleteVariant = {
  variantId: number
}

export type IPropsDetailVariant = {
  variantId: number
  enabled: boolean
  onSuccess: (data: any) => void
}

export enum INVENTORY_LEVEL_TYPE {
  AUTOMATIC_UPDATE_MENU_STATUS_AND_ALERT = 'AUTOMATIC_UPDATE_MENU_STATUS_AND_ALERT',
  AUTOMATIC_ALERT = 'AUTOMATIC_ALERT',
  NO_INVENTORY_LEVEL = 'NO_INVENTORY_LEVEL'
}

export type IPropsEnumInventoryLevel = {
  data: { id: INVENTORY_LEVEL_TYPE; value: string }[]
}

export type IPropsDetailVariantData = {
  variantId: number
  variantName: string
  isActive: boolean
  variantExternalId: string
  variantShortName: string
  createdBy: string
  createdDatetime: string
  updatedBy?: string
  updatedDatetime?: string
  inventoryLevelType?: INVENTORY_LEVEL_TYPE
  inventoryThreshold?: number
}
