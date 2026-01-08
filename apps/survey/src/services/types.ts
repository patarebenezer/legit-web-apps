import * as TypeFeedback from '@/types/feedback'
import * as TypeSurvey from '@/types/survey'

// NPS
export interface IParamsGetGuestQuestion {
  companyCode: string
  outletCode: string
  transId: string
}

export interface IDataGetGuestQuestion {
  salesNum: string
  surveyId: string
  surveyQuestionDataList: TypeFeedback.SurveyQuestionDataList[]
}

export interface IResponseGetGuestQuestion {
  data: { data: IDataGetGuestQuestion }
}

export interface IParamsGetCustomerResponse {
  guestCustomerName: string
  salesNumber: string
  reward: string
  surveyId: string
  surveyQuestionDataList: TypeFeedback.SurveyAnswerDataList[]
  transId: string
  triggerStatus: string
}

// General Survey
export interface IParamsGetGeneralQuestion {
  generalSurveyId: string
  memberCode: string
  salesNum?: string
}

export interface IDataGetGeneralQuestion {
  answers: any[]
  data: {
    endPeriod: string
    generalSurveyId: string
    name: string
    questions: TypeSurvey.SurveyQuestionDataList[]
    startPeriod: string
  }
  isAvailable: boolean
  isCompleted: boolean
}

export interface IDataSubmitGeneralQuestion {
  generalSurveyId: string
  reward: string
  rewardId: string
  rewardName: string
}

export interface IResponseGetGeneralQuestion {
  data: IDataGetGeneralQuestion
}

export interface IResponseSubmitGeneralQuestion {
  data: IDataSubmitGeneralQuestion
}

export interface IParamsGeneralAnswer {
  answer: string
  generalSurveyId: string
  memberCode: string
  questionId: string
  salesNum: string
}

export interface IParamsGeneralAllAnswer {
  allAnswers: TypeSurvey.SurveyAnswerDataList[]
  generalSurveyId: string
  memberCode: string
  salesNum: string
}
