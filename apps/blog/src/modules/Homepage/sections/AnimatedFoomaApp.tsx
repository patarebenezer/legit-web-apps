import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useInView, useAnimationControls } from 'framer-motion'
import {
  FoomaAppHome,
  FoomaAppPickup,
  FoomaAppMembership,
  FoomaAppProductList,
  FoomaAppTabView
} from '@/configs/Images'
import Image from 'next/image'

export const AnimatedFoomaApp = () => {
  const controls = useAnimationControls()
  const containerRef = useRef(null)
  const isInView = useInView(containerRef)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end']
  })

  const imageValue = useTransform(scrollYProgress, [0, 1], ['-100%', '0%'])
  const textValue = useTransform(scrollYProgress, [0, 1], ['100%', '0%'])

  useEffect(() => {
    if (isInView) {
      controls.start(_ => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.3 }
      }))
    } else {
      controls.start(_ => ({
        opacity: 0,
        y: '100%',
        transition: { duration: 0.3 }
      }))
    }
  }, [isInView, controls])

  return (
    <div
      className='relative grid grid-cols-3 overflow-hidden gap-4 content-center my-4 py-10 sm:py-0'
      ref={containerRef}
    >
      <motion.div
        className='absolute flex flex-col items-center justify-between text-center h-full w-full z-10'
        animate={controls}
      >
        <div className='linear-gradient-scaffold w-full h-2/3' />
        <div className='space-y-1 radial-gradient-scaffold w-full h-1/2 pt-10'>
          <motion.p className='font-bold sm:text-6xl text-2xl' style={{ translateX: textValue }}>
            Discover the joy <br /> of music and food
          </motion.p>
          <motion.p className='text-white-50 sm:text-2xl text-base' style={{ translateX: textValue }}>
            tailored to your unique tastes and <br /> preferences.
          </motion.p>
        </div>
      </motion.div>
      <motion.div className='space-y-4' animate={controls}>
        <Image src={FoomaAppTabView} alt='Hero Image' quality={100} priority />
        <Image src={FoomaAppMembership} alt='Hero Image' quality={100} priority />
      </motion.div>
      <motion.div className='h-full flex flex-col justify-center items-center -mt-8' style={{ translateX: imageValue }}>
        <Image src={FoomaAppHome} alt='Hero Image' quality={100} priority />
      </motion.div>
      <motion.div className='space-y-4' animate={controls}>
        <Image src={FoomaAppProductList} alt='Hero Image' quality={100} priority />
        <Image src={FoomaAppPickup} alt='Hero Image' quality={100} priority />
      </motion.div>
    </div>
  )
}
