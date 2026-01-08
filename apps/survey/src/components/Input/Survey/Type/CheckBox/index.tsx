import Image from 'next/image'
import { useMemo } from 'react'
import * as IMG from '@/configs/images'

type TComponent = {
  answer: string | string[]
  onChangeHandle: (_value: string[]) => void
  questionValue: { question: string }[]
}

const Component: React.FC<TComponent> = ({ answer, onChangeHandle, questionValue }) => {
  const RenderMain = useMemo(() => {
    if (typeof answer === 'string') return null

    return (
      <>
        {questionValue?.map((_option: { question: string }, _index: number) => (
          <button
            key={_index}
            className='w-full flex items-center gap-4 py-3'
            onClick={() => {
              if (answer?.includes(_option?.question)) {
                onChangeHandle(answer?.filter((_value: string) => _value !== _option?.question))
              } else {
                onChangeHandle([...answer, _option?.question])
              }
            }}
          >
            <Image
              src={answer?.includes(_option?.question) ? IMG.ActiveCheckBox : IMG.DeactiveCheckBox}
              alt=''
              width={24}
              height={24}
            />

            <div>
              <p className='text-sm text-white/80 font-bold'>{_option?.question}</p>
            </div>
          </button>
        ))}
      </>
    )
  }, [answer, onChangeHandle, questionValue])

  return RenderMain
}

export default Component
