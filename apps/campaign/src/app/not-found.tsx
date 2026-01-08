import Link from 'next/link'
import { NotFoundImage } from '@/configs/images'
import Image from 'next/image'

export const WA_CS = '62817831363'
const message = 'Hello, how can I help you?'
const url = `https://wa.me/${WA_CS}?text=${encodeURIComponent(message)}`

export default function NotFound() {
  return (
    <div className='flex flex-col max-w-[480px] mx-auto w-screen container h-screen items-center justify-center text-center px-6'>
      <Image src={NotFoundImage} alt='Not Found Image' />
      <div className='space-y-4'>
        <h2 className='text-2xl sm:text-5xl font-bold'>Page not found</h2>
        <p className='text-base font-medium leading-6'>
          Uh oh, we can’t seem to find the page you are looking for. Try going back the previous page or contact our{' '}
          <Link href={url} target='_blank' className='text-[#22C391]'>
            Help Center
          </Link>{' '}
          for more information
        </p>
      </div>
    </div>
  )
}
