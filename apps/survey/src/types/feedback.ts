export const QuestionTypes = {
  LAQ: 'LAQ', // Long Answer Question
  LSQ: 'LSQ', // Likert Scale Question
  MCQ: 'MCQ', // Multiple Choice Question
  NPSQ: 'NPSQ', // NPS Question
  SAQ: 'SAQ', // Short Answer Question
  SCQ: 'SCQ' // Single Choice Question
} as const

export type QuestionType = (typeof QuestionTypes)[keyof typeof QuestionTypes]
export type QuestionOption = { answerSeq: number; answerValue: string; answerType: string }
export type SurveyQuestionDataList = {
  isRequired: boolean
  questionTypeValueLikertScale: number[]
  questionResponseDataNotLikertScale: QuestionOption[]
  surveyQuestionId: string
  surveyQuestionText: string
  surveyQuestionTypeCode: QuestionType
}

export type SurveyAnswerDataList = {
  surveyQuestionId: string
  responseText: string | string[]
  completionStatusQuestion: boolean
}
