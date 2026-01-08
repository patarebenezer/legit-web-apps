export type IListColumnScheduler = {
  id: number
  minutes: number
  hours: number
  method: string
  at: string
  active: boolean
}
export type baseParams = {
  page: number
  pageSize: number
}

export type dataResponseScheduler = {
  id: number
  minutes: number
  hours: number
  method: string
  at: string
  description: string
  active: boolean
  created_by: string
  updated_by: string
  created_at: string
  updated_at: string
}

export type IListResponseScheduler = {
  code: number
  message: string
  success: boolean
  totalFilter: number
  data: dataResponseScheduler[]
}

export type IListParamsSchedulerGet = queryParamsScheduler & baseParams

export type queryParamsScheduler = {
  method?: string
  active?: boolean
}

export type bodyParamsSchedulerPost = {
  minutes: number | string
  hours: number | string
  method: string
  at: string
  description?: string
  active: boolean
  createdBy: string
}

export type bodyParamsSchedulerPut = {
  id: number
  minutes: number | string
  hours: number | string
  method: string
  at: string
  description?: string
  active: boolean
  updatedBy?: string
}

export type Form = {
  id: number
  minutes: number | string
  hours: number | string
  timeType?: string
  method: string
  description?: string
  at: string
  active: boolean
  updatedBy?: string
}
