import { useMemo } from 'react'
import * as TypeSurvey from '@/types/survey'
import * as INPUT_TYPE from './Type'

interface IProps {
  onChange: (_value: string | string[]) => void
}

const Component: React.FC<IProps & TypeSurvey.SurveyQuestionDataList & TypeSurvey.SurveyAnswerDataList> = ({
  answer,
  isRequired,
  onChange,
  question,
  questionValue,
  type
}) => {
  const RenderInput = useMemo(() => {
    switch (type) {
      case TypeSurvey.QuestionTypes.LA:
        return <INPUT_TYPE.InputTextArea answer={answer} onChangeHandle={_value => onChange(_value)} />

      case TypeSurvey.QuestionTypes.LS:
        return (
          <INPUT_TYPE.InputRange
            answer={answer}
            onChangeHandle={_value => onChange(_value)}
            questionValue={questionValue}
          />
        )

      case TypeSurvey.QuestionTypes.CB:
        return (
          <INPUT_TYPE.InputCheckBox
            answer={answer}
            onChangeHandle={_value => onChange(_value)}
            questionValue={questionValue}
          />
        )

      case TypeSurvey.QuestionTypes.SA:
        return <INPUT_TYPE.InputText answer={answer} onChangeHandle={_value => onChange(_value)} />

      case TypeSurvey.QuestionTypes.MA:
        return (
          <INPUT_TYPE.InputRadio
            answer={answer}
            onChangeHandle={_value => onChange(_value)}
            questionValue={questionValue}
          />
        )

      default:
        return null
    }
  }, [answer, onChange, questionValue, type])

  const RenderMain = useMemo(() => {
    return (
      <div className='px-5 mt-7'>
        <div>
          <p className='text-xl text-white/80 font-medium'>
            {question} {isRequired && <span className='text-red-700'>*</span>}
          </p>
        </div>

        <div className='mt-5'>{RenderInput}</div>
      </div>
    )
  }, [RenderInput, isRequired, question])

  return RenderMain
}

export default Component
