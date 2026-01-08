import React, { useEffect } from 'react'
import Image from 'next/image'
import { FnbImage } from '@/configs/Images'

import { useRef } from 'react'
import { motion, useAnimation, useInView } from 'framer-motion'

export const AnimatedFluidBackground = () => {
  const controls = useAnimation()
  const ref = useRef(null)
  const isInView = useInView(ref)

  useEffect(() => {
    if (isInView) {
      controls.start({
        opacity: 1,
        width: '100%',
        transition: {
          duration: 0.8,
          delay: 0.2,
          ease: [0.6, 0.05, 0.8, 0.9]
        }
      })
    } else {
      controls.start({
        opacity: 0,
        width: '0%',
        transition: {
          duration: 0.4,
          ease: [0.25, 0.46, 0.45, 0.94]
        }
      })
    }
  }, [controls, isInView])

  return (
    <motion.div className='w-full' ref={ref} initial='hidden' animate={controls}>
      <div className='h-screen w-screen relative overflow-hidden'>
        <Image src={FnbImage} alt='My Image' className='object-cover w-screen' />
      </div>
    </motion.div>
  )
}
