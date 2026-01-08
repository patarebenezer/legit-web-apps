import Image from 'next/image'
import { useMemo } from 'react'
import * as COMPONENT from '@components/index'
import * as MUI from '@mui/material'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'
import { url_survey } from '@utils/constants'

const Component: React.FC<TYPE.IProps> = ({ actionClose, isOpen, companyCode, branchCode, transId }) => {
  const renderMain = useMemo(() => {
    return (
      <MUI.Modal open={isOpen} onClose={actionClose}>
        <div
          onClick={() => {
            actionClose()
          }}
          className='w-screen h-screen'
        >
          <div onClick={_e => _e?.stopPropagation()} className='fixed bottom-0 w-full'>
            <div className='w-full max-w-md h-auto mx-auto'>
              <div className='w-full h-auto grid grid-cols-1 gap-0 bg-white-5 backdrop-blur-md rounded-3xl mb-2 p-4 overflow-y-auto'>
                <div className='text-justify grid grid-cols-1 divide-y divide-slate-800'>
                  <Image className='mx-auto' src={SVG.FirstPageLifestyle} alt='' width={400} height={400} />
                  <div className='mt-3 text-left mx-3'>
                    <div className='gap-y-3'>
                      <COMPONENT.TextLL variant='white/100' type='bold'>
                        Please Rate Our Service
                      </COMPONENT.TextLL>
                    </div>
                    <div className='mb-6 mt-3 gap-y-3'>
                      <COMPONENT.TextL variant='white/80' type='regular'>
                        Hi! Your experience is very important to us. It would made our day if you care to spend less
                        than 3 minutes to give your feedback.
                      </COMPONENT.TextL>
                    </div>
                  </div>
                </div>

                <div
                  role='button'
                  className='mt-auto py-4'
                  onClick={() => {
                    actionClose()
                  }}
                >
                  <COMPONENT.Button iscentered='true' size='base' variant='outline' label='View Bill' />
                </div>
                <div
                  role='button'
                  className='text-center'
                  onClick={() => {
                    window.open(`${url_survey}${companyCode}/${branchCode}/${transId}/order`, '_blank')
                    actionClose()
                  }}
                >
                  <COMPONENT.Button iscentered='true' size='base' variant='primary' label='Take Survey' />
                </div>
              </div>
            </div>
          </div>
        </div>
      </MUI.Modal>
    )
  }, [actionClose, branchCode, companyCode, isOpen, transId])

  return renderMain
}

export default Component
