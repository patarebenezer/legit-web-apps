import clsx from 'classnames'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { CoreHookMenu } from '@fooma/menu'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = ({ classNames, isFull }) => {
  const router = useRouter()

  const [dataConfig, setDataConfig] = useState<any>({})

  const slug = router.query.slug! ?? ''
  const paramsDownload = `?url=/${slug[0]}/${slug[1]}/${slug[2]}`

  const SnapshotConfig = CoreHookMenu.useGetConfig()

  useEffect(() => {
    SnapshotConfig.mutate(undefined as void, {
      onSuccess(response: any) {
        setDataConfig(response?.data?.pwa || {})
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!dataConfig?.promo?.adsHook || !dataConfig?.promo?.adsBanner) return null

  return (
    <a target='_blank' rel='noopener noreferrer' href={dataConfig?.actionDownload + paramsDownload}>
      <div className={clsx('relative h-[72px] mx-auto', isFull ? 'w-full' : 'w-[calc(100%-40px)]', classNames)}>
        <Image src={isFull ? dataConfig?.promo?.adsHook : dataConfig?.promo?.adsBanner} alt='' layout='fill' />
      </div>
    </a>
  )
}

export default Component
