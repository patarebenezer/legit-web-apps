import Image from 'next/image'
import { useMemo } from 'react'
import * as IMG from '@/configs/images'

type TComponent = {
  onChangeHandle: (_value: string) => void
  questionTypeValueLikertScale: number[]
  responseText: string | string[]
}

const Component: React.FC<TComponent> = ({ onChangeHandle, questionTypeValueLikertScale, responseText = '' }) => {
  const RenderMain = useMemo(() => {
    if (questionTypeValueLikertScale?.length === 0) return null

    return (
      <>
        <div className='flex justify-between'>
          {questionTypeValueLikertScale
            ?.map((_value: number) => _value?.toString())
            ?.map((_value: string, _index: number) => (
              <button key={_index} onClick={() => onChangeHandle(_value)}>
                <div className='flex justify-center'>
                  <p className='text-sm text-white/50 font-bold'>{_value}</p>
                </div>

                <Image
                  src={responseText === _value ? IMG.ActiveRadio : IMG.DeactiveRadio}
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
  }, [onChangeHandle, questionTypeValueLikertScale, responseText])

  return RenderMain
}

export default Component
