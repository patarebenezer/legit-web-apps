import _ from 'lodash'
import { useMemo } from 'react'
import * as COMPONENT from '@components/index'
import * as MUI from '@mui/material'
import * as TYPE from './type'
import classNames from 'classnames'

const Component: React.FC<TYPE.IProps> = ({ actionClose, actionSelect, activeMenu, data, isOpen }) => {
  const renderMain = useMemo(() => {
    return (
      <MUI.Modal open={isOpen}>
        <div
          onClick={() => {
            actionClose()
          }}
          className='w-screen h-screen'
        >
          <div onClick={_e => _e?.stopPropagation()} className='px-5 fixed bottom-0 w-full'>
            <div className='w-full max-w-md h-auto mx-auto py-8'>
              <div className='w-full h-auto max-h-[368px] grid grid-cols-1 gap-0 bg-white-5 backdrop-blur-md rounded-3xl mb-2 py-4 overflow-y-auto'>
                {data?.map((_menu: TYPE.IItemCategory, _idx: number) => (
                  <div
                    key={_idx}
                    role='button'
                    onClick={() => actionSelect(_menu?.name)}
                    className={classNames(
                      'border-l-4 px-5 w-full py-4',
                      _idx && 'border-t-2 border-t-white-5',
                      activeMenu === _menu?.name ? 'border-l-scl-green-100' : 'border-l-transparent'
                    )}
                  >
                    <COMPONENT.TextL variant='white/80' type='bold'>
                      {_.startCase(_.toLower(_menu?.name))}
                    </COMPONENT.TextL>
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
  }, [actionClose, actionSelect, activeMenu, data, isOpen])

  return renderMain
}

export default Component
