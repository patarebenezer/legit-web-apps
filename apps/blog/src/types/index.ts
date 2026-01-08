import type { ReactElement, ReactNode } from 'react'
import type { NextPage } from 'next'
import type { StaticImageData } from 'next/image'

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (_page: ReactElement) => ReactNode
}

export type ImageType = {
  id?: string
  src: string | StaticImageData
  alt: string
  desc?: string
  width?: number
  height?: number
}
