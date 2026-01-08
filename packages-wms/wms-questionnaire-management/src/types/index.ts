export type IQuestionnaireFormType = {
  id?: string
  name: string
  departmentId: string
  departmentName: string
  isActive: boolean
  isDraft: boolean
  schedules: IScheduleType[]
  isPermanent: boolean
  startDate: string
  endDate: string
  sections: IQuestionnaireSectionType[]
}

export type IScheduleType = {
  id?: string
  masterWarehouses: IMasterWarehouseType[]
  type: string | FREQUENCY
  repeatOnDay: number[]
  repeatOnDate: number[]
  startTime: string
  endTime: string
  position: number
}

export type IMasterWarehouseType = {
  masterWarehouseId: number
  masterWarehouseName: string
}

export enum FREQUENCY {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
  ONCE = 'ONCE',
  ALWAYS_ACTIVE = 'ALWAYS_ACTIVE'
}

export enum DAYS {
  MON = 1,
  TUE = 2,
  WED = 3,
  THU = 4,
  FRI = 5,
  SAT = 6,
  SUN = 7
}

export type IQuestionnaireSectionType = {
  id?: string
  name: string
  position: number
  questions: IQuestionnaireQuestionType[]
}

export type IQuestionnaireQuestionType = {
  id?: string
  title: string
  type: string | QUESTION_TYPE
  typeLabel: string
  position: number
  answerSetting: IQuestionnaireAnswerType[]
  isAttachPhoto: boolean
  photoMinAttachment?: number
  photoMaxAttachment?: number
  isAttachVideo: boolean
  videoMinAttachment?: number
  isAttachDocument: boolean
  documentMinAttachment?: number
  documentMaxAttachment?: number
}

export enum QUESTION_TYPE {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  RED_YELLOW_GREEN = 'RED_YELLOW_GREEN',
  MULTIPLE_CHOICE_WITH_SCORE = 'MULTIPLE_CHOICE_WITH_SCORE',
  OPEN_ENDED = 'OPEN_ENDED',
  YES_NO = 'YES_NO',
  RANGE_FLAG = 'RANGE_FLAG'
}

export type IQuestionnaireAnswerType = {
  answerDesc?: string
  answerSeq: number
  answerColor?: string
  answerScore?: number
  answerMin?: number
  answerMax?: number
}

export enum COLOR_FLAG {
  GREEN = 'GREEN',
  YELLOW = 'YELLOW',
  RED = 'RED'
}

export type IRequestListWarehouse = {
  limit: number
  pageIndex: number
  orderBy: 'master_warehouse_name'
  sortBy: 'asc' | 'desc'
  persona: 'outlet'
}

export type IResponseListWarehouse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IWarehouseType[]
}

export type IWarehouseType = {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
  masterWarehouseAddress: string
  persona: string
  brandName: string
  brandCode: string
  managementName: string
  managementCode: string
  sitesName: string
  sitesCode: string
  isMaintainExpiredDate: boolean
  accountId: number
  accountCode: string
  accountName: string
  isCustomer: boolean
}

export type IResponseListDepartment = {
  data: IDepartementType[]
}

export type IDepartementType = {
  id: string
  name: string
  code: string
}

export type IPayloadCreateQuestionnaire = {
  id?: string
  name: string
  departmentId: string
  isActive: boolean
  isDeleted?: boolean
  isDraft: boolean
  isPermanent: boolean
  startDate: string
  endDate: string | null
  schedules: IPayloadSchedule[]
  sections: IPayloadSections[]
}

export type IPayloadSchedule = {
  id?: string
  type: string
  details: number[]
  masterWarehouseIds: number[] | null
  startTime: string
  endTime: string
  position: number
}

export type IPayloadSections = {
  id?: string
  name: string
  position: number
  questions: IPayloadQuestion[]
}

export type IPayloadQuestion = {
  id?: string
  title: string
  type: string
  position: number
  photoMinAttachment: number
  photoMaxAttachment: number
  videoMinAttachment: number
  documentMinAttachment: number
  documentMaxAttachment: number
  answerSetting: string
}

export type IRequestListQuestionnaire = {
  orderBy: 'created_at'
  sortBy: 'asc' | 'desc'
  pageSize: number
  pageIndex: number
  departmentId?: string
  name?: string
  status?: boolean
  masterWarehouseName?: string
}

export type IResponseListQuestionnaire = {
  data: IListQuestionnaire[]
  totalData: number
}

export type IListQuestionnaire = {
  id: string
  name: string
  departmentId: string
  departmentName: string
  isActive: boolean
  isDeleted: boolean
  isDraft: boolean
  totalQuestion: number
  date: string
  masterWarehouseNames?: string[]
}
