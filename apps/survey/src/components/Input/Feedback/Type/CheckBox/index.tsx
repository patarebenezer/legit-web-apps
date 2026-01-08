import Image from 'next/image'
import { useMemo } from 'react'
import * as TypeFeedback from '@/types/feedback'
import * as IMG from '@/configs/images'

type TComponent = {
  onChangeHandle: (_value: string[]) => void
  questionResponseDataNotLikertScale: TypeFeedback.QuestionOption[]
  responseText: string | string[]
}

const Component: React.FC<TComponent> = ({ onChangeHandle, questionResponseDataNotLikertScale, responseText }) => {
  const RenderMain = useMemo(() => {
    if (typeof responseText === 'string') return null

    return (
      <>
        {questionResponseDataNotLikertScale?.map((_option: TypeFeedback.QuestionOption, _index: number) => (
          <button
            key={_index}
            className='w-full flex items-center gap-4 py-3'
            onClick={() => {
              if (responseText?.includes(_option?.answerValue)) {
                onChangeHandle(responseText?.filter((_value: string) => _value !== _option?.answerValue))
              } else {
                onChangeHandle([...responseText, _option?.answerValue])
              }
            }}
          >
            <Image
              src={responseText?.includes(_option?.answerValue) ? IMG.ActiveCheckBox : IMG.DeactiveCheckBox}
              alt=''
              width={24}
              height={24}
            />

            <div>
              <p className='text-sm text-white/80 font-bold'>{_option?.answerValue}</p>
            </div>
          </button>
        ))}
      </>
    )
  }, [onChangeHandle, questionResponseDataNotLikertScale, responseText])

  return RenderMain
}

export default Component
