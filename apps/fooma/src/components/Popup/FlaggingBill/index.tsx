import Image from 'next/image'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { CoreHookMenu } from '@fooma/menu'
import { CoreUtilsNumbro } from '@fooma/utils'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as MUI from '@mui/material'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = ({ actionClose, actionToBill, isOpen, potencyCoin }) => {
  const [dataConfig, setDataConfig] = useState<any>({})

  const SnapshotConfig = CoreHookMenu.useGetConfig()

  useEffect(() => {
    SnapshotConfig.mutate(undefined as void, {
      onSuccess(response: any) {
        setDataConfig(response?.data?.pwa || {})
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const splitter = useCallback((str: string, separator: string, replacer: any) => {
    const result: any[] = str.split(separator)
    const finalResult: any[] = []

    for (let i = 0; i < result.length - 1; i++) {
      finalResult.push(result[i])
      finalResult.push(replacer)
    }

    finalResult.push(result[result.length - 1])

    return finalResult
  }, [])

  const renderDescription = useMemo(() => {
    if (!dataConfig?.promo?.bill?.title) return null

    return (
      <div className='mb-4'>
        <div className='text-center mb-1'>
          {splitter(
            dataConfig?.promo?.bill?.title,
            '{coin}',
            <div className='inline-block mx-1.5'>
              <div className='relative flex flex-none items-center'>
                <Image className='absolute flex-none' alt='coin' src={SVG.CoinNew} width={16} height={16} />
                <COMPONENT.TextM className='ml-[18px]' variant='white/50' type='regular'>
                  {`${CoreUtilsNumbro.default.formatCurrency(potencyCoin?.toString() || '0')}`}
                </COMPONENT.TextM>
              </div>
            </div>
          )?.map(_content => (
            <>
              {typeof _content === 'string' && _content?.includes('\n') ? (
                <>
                  {_content?.split('\n')?.map((_title: string, _index: number) => (
                    <div key={_index}>
                      <COMPONENT.TextM variant='white/50' type='regular' className='inline-block'>
                        {_title}
                      </COMPONENT.TextM>
                    </div>
                  ))}
                </>
              ) : (
                <COMPONENT.TextM variant='white/50' type='regular' className='inline-block'>
                  {_content}
                </COMPONENT.TextM>
              )}
            </>
          ))}
        </div>
      </div>
    )
  }, [dataConfig?.promo?.bill?.title, potencyCoin, splitter])

  const renderMain = useMemo(() => {
    return (
      <MUI.Modal open={isOpen} className='backdrop-blur-lg'>
        <div
          onClick={() => {
            actionClose()
          }}
          className='w-screen h-screen bg-[#060D2C]/30'
        >
          <div onClick={_e => _e?.stopPropagation()} className='fixed bottom-0 w-full'>
            <div className='w-full h-auto max-w-md px-5 pb-8 mx-auto'>
              <COMPONENT.PromoGeneral isFull classNames='mb-4 rounded-xl' />

              <div className='w-full h-auto max-h-[368px] grid grid-cols-1 gap-0 bg-white-5 backdrop-blur-2xl rounded-3xl mb-2 p-4 overflow-y-auto'>
                <div className='mb-4 text-center'>
                  <COMPONENT.TextL variant='white/80' type='bold'>
                    Oops!
                  </COMPONENT.TextL>
                </div>

                {renderDescription}

                <div className='py-4 text-center'>
                  <a target='_blank' rel='noopener noreferrer' href='https://fooma.onelink.me/LFAt/PwatoFooma'>
                    <COMPONENT.TextL variant='scl-green/100' type='bold'>
                      Download Fooma App
                    </COMPONENT.TextL>
                  </a>
                </div>
                <div
                  role='button'
                  onClick={() => {
                    actionToBill()
                  }}
                  className='py-4 text-center'
                >
                  <COMPONENT.TextL variant='white/80' type='bold'>
                    Stay & continue to see bill
                  </COMPONENT.TextL>
                </div>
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
  }, [actionClose, actionToBill, isOpen, renderDescription])

  return renderMain
}

export default Component
