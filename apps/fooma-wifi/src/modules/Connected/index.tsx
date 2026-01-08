import React, { useMemo } from 'react'
import * as SVG from '@/configs/Svgs'
import Image from 'next/image'
import * as COMPONENT from '@/components/index'

export default function Connected() {
  const RenderMain = useMemo(() => {
    return (
      <>
        <main className='flex flex-col mt-5 my-10 justify-center items-center w-full'>
          <div className='flex flex-col mt-4 text-center max-w-[300px]'>
            <div className='flex justify-center items-center'>
              <Image src={SVG.IconConnected} alt='' width={184} />
            </div>
            <div className='mt-5 mx-8 text-2xl text-center text-white-100 font-semibold'>
              Yay you’re connected to Ismaya wifi
            </div>
          </div>
        </main>
      </>
    )
  }, [])

  return (
    <main className='flex flex-col'>
      <COMPONENT.Container className='flex flex-col space-y-6 my-8'>
        <COMPONENT.BaseContainer>
          {RenderMain}
          <COMPONENT.Footer />
        </COMPONENT.BaseContainer>
      </COMPONENT.Container>
    </main>
  )
}
