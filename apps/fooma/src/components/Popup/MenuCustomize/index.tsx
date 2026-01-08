import { useMemo } from 'react'
import * as TYPE from './type'
import * as COMPONENT from '@components/index'
import * as MUI from '@mui/material'

const Component: React.FC<TYPE.IProps> = ({ actionAddMenu, actionClose, data, isOpen }) => {
  const renderMain = useMemo(() => {
    return (
      <MUI.Modal open={isOpen}>
        <div
          onClick={() => {
            actionClose()
          }}
          className='w-screen h-screen'
        >
          <div onClick={_e => _e?.stopPropagation()} className='fixed bottom-0 w-full'>
            <div className='w-full max-w-md h-auto mx-auto px-5 py-8'>
              <div className='w-full h-auto max-h-[368px] grid grid-cols-1 gap-0 bg-white-5 backdrop-blur-md rounded-3xl mb-2 p-4 overflow-y-auto divide-y divide-white-5'>
                <div
                  role='button'
                  onClick={() => {
                    actionAddMenu({})
                  }}
                  className='text-center py-3'
                >
                  <COMPONENT.TextL variant='white/80' type='bold'>
                    Customize Another
                  </COMPONENT.TextL>
                </div>
                {data?.map((_item: TYPE.ICartItem, _idx: number) => (
                  <div
                    role='button'
                    onClick={() => {
                      actionAddMenu({ id: _item?.id })
                    }}
                    className='text-center py-3'
                  >
                    <COMPONENT.TextL variant='white/80' type='bold'>
                      {_item?.productName} {`(${_item?.qty})`}
                    </COMPONENT.TextL>
                    <COMPONENT.TextS variant='white/50' type='regular'>
                      {_item?.choosenVariants?.map((_variant: TYPE.IVariant, _idx2: number) => (
                        <COMPONENT.TextS key={_idx2} variant='white/50' type='regular'>
                          {_variant?.variantName}
                        </COMPONENT.TextS>
                      ))}
                    </COMPONENT.TextS>
                  </div>
                ))}
              </div>
              <div
                role='button'
                onClick={() => {
                  actionClose()
                }}
                className='flex justify-center py-4 bg-white-5 backdrop-blur-md rounded-3xl'
              >
                <COMPONENT.TextL variant='white/80' type='bold'>
                  Back
                </COMPONENT.TextL>
              </div>
            </div>
          </div>
        </div>
      </MUI.Modal>
    )
  }, [actionAddMenu, actionClose, data, isOpen])

  return renderMain
}

export default Component
