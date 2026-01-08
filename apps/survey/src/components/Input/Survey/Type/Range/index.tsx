import Image from 'next/image'
import { useMemo } from 'react'
import * as IMG from '@/configs/images'

type TComponent = {
  answer: string | string[]
  onChangeHandle: (_value: string) => void
  questionValue: { question: string }[]
}

const Component: React.FC<TComponent> = ({ answer, onChangeHandle, questionValue }) => {
  const RenderMain = useMemo(() => {
    if (questionValue?.length === 0) return null

    return (
      <>
        <div className='flex justify-between'>
          {questionValue?.map((_, _index: number) => (
            <button key={_index} onClick={() => onChangeHandle(String(_index + 1))}>
              <div className='flex justify-center'>
                <p className='text-sm text-white/50 font-bold'>{String(_index + 1)}</p>
              </div>

              <Image
                src={answer === String(_index + 1) ? IMG.ActiveRadio : IMG.DeactiveRadio}
                alt=''
                width={24}
                height={24}
              />
            </button>
          ))}
        </div>

        <div className='flex justify-between mt-0.5 text-sm text-white/50 text-center font-medium'>
          <div>
            <p>
              Very <br /> Bad
            </p>
          </div>

          <div>
            <p>
              Very <br /> Good
            </p>
          </div>
        </div>
      </>
    )
  }, [answer, onChangeHandle, questionValue])

  return RenderMain
}

export default Component
