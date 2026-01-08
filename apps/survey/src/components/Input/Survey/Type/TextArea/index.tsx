import classNames from 'classnames'
import React, { useCallback, useMemo, useRef, useState } from 'react'
import * as Common from '@/utils/commons'

type TComponent = {
  answer: string | string[]
  max?: number
  onChangeHandle: (_value: string) => void
}

const Component: React.FC<TComponent> = ({ answer, max = 200, onChangeHandle }) => {
  const ref = useRef<HTMLTextAreaElement>(null)
  const [isFocus, setIsFocus] = useState<boolean>(false)

  const onGetFocus = useCallback(() => {
    setIsFocus(true)

    if (ref.current) {
      ref.current.focus()
    }
  }, [])

  const RenderMain = useMemo(() => {
    return (
      <>
        <div
          onClick={() => onGetFocus()}
          className={classNames(
            'relative w-full h-[146px] px-4 pt-6 pb-2 rounded-t-md bg-white/5 border-b',
            isFocus ? 'border-white/50' : 'border-white/[.12]'
          )}
        >
          <div className={classNames('absolute', isFocus || answer?.length ? 'top-2' : 'top-4')}>
            <p className={classNames('text-white/50 font-normal', isFocus || answer?.length ? 'text-xs' : 'text-base')}>
              Answer
            </p>
          </div>

          <textarea
            ref={ref}
            onBlur={() => setIsFocus(false)}
            className='w-full h-full bg-transparent text-base text-[#E6E1E5] font-normal resize-none focus:outline-none'
            value={answer}
            onChange={(_event: React.ChangeEvent<HTMLTextAreaElement>) => {
              _event?.preventDefault()
              onChangeHandle(Common.validatingInput(_event?.target?.value)?.slice(0, max))
            }}
          />
        </div>

        <div className='flex justify-end mt-1'>
          <p className='text-xs text-white/50 font-normal'>
            {answer?.length}/{max}
          </p>
        </div>
      </>
    )
  }, [answer, isFocus, max, onChangeHandle, onGetFocus])

  return RenderMain
}

export default Component
