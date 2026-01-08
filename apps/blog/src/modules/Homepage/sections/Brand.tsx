import Image from 'next/image'
import { useEffect } from 'react'
import { motion, useInView, useAnimationControls } from 'framer-motion'
import { useLandingPageContext } from '@/components/Layouts/LandingPageBase'
import {
  IsmayaBrand,
  DragonFlyBrand,
  DjournalCoffee,
  Kitchenette,
  SocialHouse,
  ThePeopleCafe,
  SushiGroove,
  PizzaEbirra,
  Skye,
  AA,
  MrFox,
  Manarai,
  SocialGarden,
  OsteriaGia,
  Pastaria,
  Seitan,
  Sekfan,
  Ryujin,
  Legit,
  Semaja,
  TokyoBellyMaskot,
  Haraku,
  Flor
} from '@/configs/Images'

const BRAND_LIST = [
  {
    src: IsmayaBrand,
    alt: 'Ismaya'
  },
  {
    src: DragonFlyBrand,
    alt: 'Dragon Fly'
  },
  {
    src: DjournalCoffee,
    alt: 'Djournal Coffee'
  },
  {
    src: Kitchenette,
    alt: 'Kitchenette'
  },
  {
    src: SocialHouse,
    alt: 'Social House'
  },
  {
    src: MrFox,
    alt: 'MrFox'
  },
  {
    src: ThePeopleCafe,
    alt: 'The People Cafe'
  },
  {
    src: Manarai,
    alt: 'Manarai'
  },
  {
    src: PizzaEbirra,
    alt: 'Pizza Ebirra'
  },
  {
    src: SushiGroove,
    alt: 'Sushi Groove'
  },
  {
    src: TokyoBellyMaskot,
    alt: 'Tokyo Belly'
  },
  {
    src: OsteriaGia,
    alt: 'OsteriaGia'
  },

  {
    src: AA,
    alt: 'AA'
  },
  {
    src: SocialGarden,
    alt: 'SocialGarden'
  },
  {
    src: Skye,
    alt: 'Kitchenette'
  },
  {
    src: Semaja,
    alt: 'Semaja'
  },
  {
    src: Haraku,
    alt: 'Haraku Ramen'
  },
  {
    src: Flor,
    alt: 'Flor'
  },
  {
    src: Legit,
    alt: 'Legit'
  },
  {
    src: Pastaria,
    alt: 'Pastaria'
  },
  {
    src: Seitan,
    alt: 'Seitan'
  },
  {
    src: Sekfan,
    alt: 'Sekfan'
  },
  {
    src: Ryujin,
    alt: 'Ryujin'
  }
]

export function Brand() {
  const controls = useAnimationControls()
  const { brandRef } = useLandingPageContext()
  const isInView = useInView(brandRef)

  useEffect(() => {
    if (isInView) {
      controls.start(_ => ({
        opacity: 1,
        transition: { duration: 1 }
      }))
    } else {
      controls.start(_ => ({
        opacity: 0,
        transition: { duration: 1 }
      }))
    }
  }, [isInView, controls])

  return (
    <div ref={brandRef}>
      <h1 className='text-center text-4xl font-black mt-16'>Brands</h1>
      <motion.div animate={controls} className='mt-16 space-y-14'>
        <div className='flex flex-wrap sm:gap-x-12 gap-y-16 items-center justify-center gap-x-8'>
          {BRAND_LIST.map((brand, y) => (
            <Image key={y} src={brand.src} alt={brand.alt} className='sm:w-auto w-1/4' />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
