import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect, useMemo, useState } from 'react'
import { CoreHookMenu } from '@fooma/menu'
import * as COMPONENT from '@components/index'
import * as MUI from '@mui/material'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = ({ actionClose, isOpen, brandId, outletId }) => {
  const router = useRouter()

  const [dataConfig, setDataConfig] = useState<any>({})
  const [dataPopUp, setDataPopUp] = useState<any>({})

  const slug = router.query.slug! ?? ''
  const paramsDownload = `?url=/${slug[0]}/${slug[1]}/${slug[2]}`

  const SnapshotGetPopUp = CoreHookMenu.useGetPopUp()
  const SnapshotConfig = CoreHookMenu.useGetConfig()

  useEffect(() => {
    SnapshotConfig.mutate(undefined as void, {
      onSuccess(response: any) {
        setDataConfig(response?.data?.pwa || {})
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (brandId && outletId) {
      SnapshotGetPopUp.mutate(
        {
          brandId,
          outletId
        },
        {
          onSuccess(response: any) {
            setDataPopUp(response?.data?.data?.[0] || null)
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandId, outletId])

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
            <div className='w-full h-auto max-w-md px-5 py-8 mx-auto'>
              <div className='grid w-full h-auto grid-cols-1 gap-0 p-4 mb-2 overflow-y-auto bg-white-5 backdrop-blur-md rounded-3xl'>
                {dataPopUp ? (
                  <>
                    <div className='mb-4 text-center'>
                      {dataPopUp?.popUpTitle?.split('\n')?.map((_title: string, _index: number) => (
                        <div key={_index} className='mb-1'>
                          <COMPONENT.TextLL variant='white/100' type='medium'>
                            {_title}
                          </COMPONENT.TextLL>
                        </div>
                      ))}
                    </div>

                    <div className='mb-4 text-justify grid grid-cols-1 divide-y divide-slate-800'>
                      {dataPopUp?.imageUrl && (
                        <Image className='mx-auto' src={dataPopUp?.imageUrl} alt='' width={400} height={400} />
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    {dataConfig?.promo?.titleModal && (
                      <div className='mb-4 text-center'>
                        {dataConfig?.promo?.titleModal?.split('\n')?.map((_title: string, _index: number) => (
                          <div key={_index} className='mb-1'>
                            <COMPONENT.TextLL variant='white/100' type='bold'>
                              {_title}
                            </COMPONENT.TextLL>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className='mb-4 text-justify grid grid-cols-1 divide-y divide-slate-800'>
                      {dataConfig?.features?.useBannerModal ? (
                        <>
                          {dataConfig?.promo?.banner?.modal && (
                            <Image
                              className='mx-auto'
                              src={dataConfig?.promo?.banner?.modal}
                              alt=''
                              width={400}
                              height={400}
                            />
                          )}
                        </>
                      ) : (
                        <>
                          {dataConfig?.promo?.contents?.map((_content: string, _idx: number) => (
                            <div key={_idx} className='flex justify-between gap-4 py-2'>
                              <COMPONENT.TextM variant='white/100' type='regular'>
                                {_content}
                              </COMPONENT.TextM>
                              <div className='flex-none h-full flex items-center'>
                                <Image src={SVG.Checklist} alt='checklist' width={10} height={6} />
                              </div>
                            </div>
                          ))}
                        </>
                      )}
                    </div>
                  </>
                )}
                {dataPopUp ? (
                  <>
                    <div className='mt-auto'>
                      <a target='_blank' rel='noopener noreferrer' href={dataConfig?.actionDownload + paramsDownload}>
                        <COMPONENT.Button
                          iscentered='true'
                          size='base'
                          variant='primary'
                          label={dataPopUp ? 'Open Fooma' : dataConfig?.promo?.titleButtonDownload}
                        />
                      </a>
                    </div>
                    <div
                      role='button'
                      className='text-center py-4'
                      onClick={() => {
                        actionClose()
                      }}
                    >
                      <COMPONENT.Button iscentered='true' size='base' variant='ghost' label='Stay here to continue' />
                    </div>
                  </>
                ) : (
                  <>
                    <div className='mt-auto'>
                      <a target='_blank' rel='noopener noreferrer' href={dataConfig?.actionDownload + paramsDownload}>
                        <COMPONENT.Button iscentered='true' size='base' variant='primary' label='Open Fooma' />
                      </a>
                    </div>
                    <div
                      role='button'
                      className='text-center py-4'
                      onClick={() => {
                        actionClose()
                      }}
                    >
                      <COMPONENT.Button iscentered='true' size='base' variant='ghost' label='Stay here to continue' />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </MUI.Modal>
    )
  }, [
    actionClose,
    dataConfig?.actionDownload,
    dataConfig?.features?.useBannerModal,
    dataConfig?.promo?.banner?.modal,
    dataConfig?.promo?.contents,
    dataConfig?.promo?.titleButtonDownload,
    dataConfig?.promo?.titleModal,
    dataPopUp,
    isOpen,
    paramsDownload
  ])

  return renderMain
}

export default Component
