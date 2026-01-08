import React, { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'

import { FoomaAppHome } from '@/configs/Images'

export function AnimatedHero() {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['end end', 'end start']
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  return (
    <div ref={ref} className='flex flex-col-reverse sm:grid sm:grid-cols-2 grid-cols-1 gap-4 mt-8 mb-10 relative'>
      <motion.div
        className='hidden sm:flex sm:flex-col items-center sm:items-start justify-center space-y-1 sm:space-y-4 text-center'
        style={{ scale, opacity }}
      >
        <div className='font-bold sm:text-[96px] text-3xl'>
          <p className='sm:leading-[96px]'>Welcome</p>
          <p className='sm:leading-[96px]'>to Fooma</p>
        </div>
        <p className='text-white-50 sm:text-2xl text-base'>The ultimate F&B experience app! </p>
      </motion.div>
      <motion.div style={{ opacity, scale }} className='flex sm:justify-end justify-center'>
        <Image src={FoomaAppHome} className='w-auto sm:h-[850px] h-[600px]' alt='Hero Image' quality={100} />
      </motion.div>

      <motion.div
        className='sm:hidden absolute w-full flex flex-col items-center justify-center space-y-1 text-center bottom-0 py-10 bg-scaffold-20'
        style={{
          scale,
          opacity,
          background:
            'radial-gradient(100% 100% at 50% 100%, #0A0D2C 51.32%, rgba(10, 13, 44, 0) 100%), linear-gradient(180deg, rgba(10, 13, 44, 0) 0%, rgba(10, 13, 44, 0.8) 37.83%) '
        }}
      >
        <div className='font-bold sm:text-[96px] text-3xl'>
          <p className='sm:leading-[96px]'>Welcome</p>
          <p className='sm:leading-[96px]'>to Fooma</p>
        </div>
        <p className='text-white-50 sm:text-2xl text-base'>The ultimate F&B experience app!</p>
      </motion.div>
    </div>
  )
}
