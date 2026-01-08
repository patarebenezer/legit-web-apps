import { useMemo } from 'react'
import * as TypeFeedback from '@/types/feedback'
import * as INPUT_TYPE from './Type'

interface IProps {
  onChange: (_value: string | string[]) => void
}

const Component: React.FC<IProps & TypeFeedback.SurveyQuestionDataList & TypeFeedback.SurveyAnswerDataList> = ({
  onChange,
  isRequired,
  questionTypeValueLikertScale = [],
  questionResponseDataNotLikertScale = [],
  responseText,
  surveyQuestionText,
  surveyQuestionTypeCode
}) => {
  const RenderInput = useMemo(() => {
    switch (surveyQuestionTypeCode) {
      case TypeFeedback.QuestionTypes.LAQ:
        return <INPUT_TYPE.InputTextArea onChangeHandle={_value => onChange(_value)} responseText={responseText} />
      case TypeFeedback.QuestionTypes.LSQ:
      case TypeFeedback.QuestionTypes.NPSQ:
        return (
          <INPUT_TYPE.InputRange
            onChangeHandle={_value => onChange(_value)}
            questionTypeValueLikertScale={questionTypeValueLikertScale}
            responseText={responseText}
          />
        )
      case TypeFeedback.QuestionTypes.MCQ:
        return (
          <INPUT_TYPE.InputCheckBox
            onChangeHandle={_value => onChange(_value)}
            questionResponseDataNotLikertScale={questionResponseDataNotLikertScale}
            responseText={responseText}
          />
        )
      case TypeFeedback.QuestionTypes.SAQ:
        return <INPUT_TYPE.InputText onChangeHandle={_value => onChange(_value)} responseText={responseText} />
      case TypeFeedback.QuestionTypes.SCQ:
        return (
          <INPUT_TYPE.InputRadio
            onChangeHandle={_value => onChange(_value)}
            questionResponseDataNotLikertScale={questionResponseDataNotLikertScale}
            responseText={responseText}
          />
        )
      default:
        return null
    }
  }, [onChange, questionResponseDataNotLikertScale, questionTypeValueLikertScale, responseText, surveyQuestionTypeCode])

  const RenderMain = useMemo(() => {
    return (
      <div className='px-5 mt-7'>
        <div>
          <p className='text-xl text-white/80 font-medium'>
            {surveyQuestionText} {isRequired && <span className='text-red-700'>*</span>}
          </p>
        </div>

        <div className='mt-5'>{RenderInput}</div>
      </div>
    )
  }, [RenderInput, isRequired, surveyQuestionText])

  return RenderMain
}

export default Component
