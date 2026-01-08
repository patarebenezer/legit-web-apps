import classNames from 'classnames'
import React, { useCallback, useMemo, useRef, useState } from 'react'
import * as Common from '@/utils/commons'

type TComponent = {
  max?: number
  onChangeHandle: (_value: string) => void
  responseText: string | string[]
}

const Component: React.FC<TComponent> = ({ max = 100, onChangeHandle, responseText = '' }) => {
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
            'relative w-full h-14 px-4 pt-6 pb-2 rounded-t-md bg-white/5 border-b',
            isFocus ? 'border-white/50' : 'border-white/[.12]'
          )}
        >
          <div className={classNames('absolute', isFocus || responseText?.length ? 'top-2' : 'top-4')}>
            <p
              className={classNames(
                'text-white/50 font-normal',
                isFocus || responseText?.length ? 'text-xs' : 'text-base'
              )}
            >
              Answer
            </p>
          </div>

          <input
            className='w-full h-full bg-transparent text-base text-[#E6E1E5] font-normal focus:outline-none'
            value={responseText}
            onChange={(_event: React.ChangeEvent<HTMLInputElement>) => {
              _event?.preventDefault()
              onChangeHandle(Common.validatingInput(_event?.target?.value)?.slice(0, max))
            }}
          />
        </div>

        <div className='flex justify-end mt-1'>
          <p className='text-xs text-white/50 font-normal'>
            {responseText?.length}/{max}
          </p>
        </div>
      </>
    )
  }, [isFocus, max, onChangeHandle, onGetFocus, responseText])

  return RenderMain
}

export default Component
