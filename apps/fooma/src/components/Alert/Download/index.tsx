import clsx from 'classnames'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { CoreHookMenu } from '@fooma/menu'
import { CoreUtilsCookies } from '@fooma/utils'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = ({ isScrolled }) => {
  const isStayDownloadFooma = CoreUtilsCookies.getCookie('isStayDownloadFooma')
  const router = useRouter()

  const slug = router.query.slug! ?? ''
  const paramsDownload = `?url=/${slug[0]}/${slug[1]}/${slug[2]}`

  const [dataConfig, setDataConfig] = useState<any>({})
  const [isStay, setIsStay] = useState<boolean>(true)

  const SnapshotConfig = CoreHookMenu.useGetConfig()

  useEffect(() => {
    SnapshotConfig.mutate(undefined as void, {
      onSuccess(response: any) {
        setDataConfig(response?.data?.pwa || {})
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!isStayDownloadFooma || !isStay) {
    return null
  }

  return (
    <div
      className={clsx('-mt-0.5 mb-2 sticky top-0 z-10 w-full h-14', isScrolled && 'bg-scaffold-50 backdrop-blur-md')}
    >
      <div className='w-full h-full flex justify-between gap-1 items-center px-4 bg-white-5'>
        <div className='flex gap-2 items-center'>
          <div className='mt-2'>
            <Image src={SVG.Fooma} alt='' width={26} height={26} />
          </div>
          <div>
            <COMPONENT.TextM variant='white/100' type='bold'>
              Fooma
            </COMPONENT.TextM>
            <COMPONENT.TextS variant='white/100' type='regular'>
              {dataConfig?.promo?.title || 'A new destination for foodie'}
            </COMPONENT.TextS>
          </div>
        </div>

        <div className='flex flex-none gap-1 mt-1'>
          <a target='_blank' rel='noopener noreferrer' href={dataConfig?.actionDownload + paramsDownload}>
            <COMPONENT.Button variant='primary' size='download' label='Open' />
          </a>
          <button
            onClick={() => {
              setIsStay(false)
              CoreUtilsCookies.setCookie('isStayDownloadFooma', '')
            }}
          >
            <Image src={SVG.IconXDelete} alt='' width={24} height={24} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Component
