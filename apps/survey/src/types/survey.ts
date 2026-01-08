export const QuestionTypes = {
  SA: 'SA', // Short Answer
  LA: 'LA', // Long Answer
  MA: 'MA', // Multiple Answer
  CB: 'CB', // Check Boxes
  LS: 'LS' // Likert Scale
} as const

export type QuestionType = (typeof QuestionTypes)[keyof typeof QuestionTypes]
export type SurveyQuestionDataList = {
  isRequired: boolean
  question: string
  questionId: string
  questionValue: { question: string }[]
  type: QuestionType
}
export type SurveyAnswerDataList = {
  answer: string | string[]
  questionId: string
}
