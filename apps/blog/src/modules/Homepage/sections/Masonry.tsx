import Image, { StaticImageData } from 'next/image'
import {
  Masonry2,
  Masonry3,
  Masonry4,
  Masonry5,
  Masonry6,
  Masonry7,
  Masonry1Mobile,
  Masonry2Mobile,
  Masonry3Mobile,
  Masonry4Mobile,
  Masonry5Mobile,
  Masonry6Mobile,
  Masonry7Mobile
} from '@/configs/Images'

type MasonryItemProps = {
  imageData: { src: StaticImageData; alt: string; width: number; height: number }
  title?: string
  description?: string[]
}

const MASONRY_DATA_MOBILE = [
  {
    alt: 'meal',
    title: 'Intuitive Curation for Your Delivered Meals',
    desc: 'Discover a personalized menu tailored to your taste buds. Experience the convenience of handpicked dishes delivered straight to your doorstep with our intuitive curation. Enjoy a hassle-free dining experience from the comfort of your home, courtesy of Fooma.',
    icon: Masonry2Mobile
  },
  {
    alt: 'dine-in',
    title: 'Dine-in Made Easy with Self Order',
    desc: 'Take control of your dining experience with our self-order feature. Explore the menu and place your order seamlessly through our app. Skip the wait and enjoy your meal without any interruptions. With Fooma, dining in has never been more convenient.',
    icon: Masonry3Mobile
  },
  {
    alt: 'cashback',
    title: 'More value with Fooma coin cashback',
    desc: 'Savor the exceptional service of our outlet staff as they serve up delicious meals. With Fooma, every purchase earns you coins cashback, adding even more value to your dining experience. Indulge in delectable dishes while enjoying the rewards. Elevate your F&B experience with us.',
    icon: Masonry4Mobile
  },
  {
    alt: 'easy to use',
    title: 'Easy and Quick Reservations on the Go',
    desc: "Make easy and quick reservations directly from your phone. No more waiting or uncertainty. Whether it's a casual gathering or a special occasion, reserve your spot effortlessly. Fooma makes reservation management easy, so you can focus on enjoying your dining experience.",
    icon: Masonry5Mobile
  },
  {
    alt: 'event reminder',
    title: 'Never Miss an Event Again',
    desc: "Immerse yourself in the excitement of live events. Stay up-to-date with real-time updates, ticket availability, and event news. Never miss out on concerts, performances, or exclusive shows again. Fooma ensures you're always in the know, so you can enjoy every moment.",
    icon: Masonry6Mobile
  },
  {
    alt: 'lifestyle',
    title: 'Your Lifestyle Partner for Culinary Adventures',
    desc: 'Enhance your lifestyle with Fooma as your trusted companion. Discover the latest trends, exclusive offers, and hidden culinary gems. Let Fooma be your guide to unforgettable dining experiences and culinary adventures. Elevate your lifestyle with Fooma by your side.',
    icon: Masonry7Mobile
  }
]

const MASONRY_DATA = [
  [
    { imageData: { src: Masonry2, alt: '', width: 500, height: 550.77 } },
    { imageData: { src: Masonry3, alt: '', width: 500, height: 550.77 } },
    { imageData: { src: Masonry4, alt: '', width: 500, height: 521.07 } }
  ],
  [
    { imageData: { src: Masonry5, alt: '', width: 500, height: 486 } },
    { imageData: { src: Masonry6, alt: '', width: 500, height: 506 } },
    { imageData: { src: Masonry7, alt: '', width: 500, height: 630.61 } }
  ]
]

export function Masonry() {
  return (
    <>
      <div className='sm:hidden grid grid-cols-1 gap-4'>
        <div className='w-full'>
          <Image src={Masonry1Mobile} alt='fnb-frame' className='w-full' />
        </div>
        {MASONRY_DATA_MOBILE.map((item, idx) => (
          <div key={idx} className='w-full flex flex-col gap-4 bg-white-5 py-[40px] px-[25px] rounded-3xl'>
            <Image src={item.icon} alt={item.alt} />
            <p className='text-[36px] leading-[44px] font-bold'>{item.title}</p>
            <p className='text-base text-white-50 leading-[24px]'>{item.desc}</p>
          </div>
        ))}
      </div>
      <div className='hidden sm:grid sm:grid-cols-2 grid-cols-1 gap-4 sm:gap-6'>
        {MASONRY_DATA.map((columns: MasonryItemProps[], x) => (
          <div key={x} className='grid gap-4'>
            {columns.map((item: MasonryItemProps, idx: number) => (
              <div key={idx} className='relative'>
                <Image
                  src={item?.imageData?.src}
                  alt={item?.imageData?.alt}
                  width={item?.imageData?.width}
                  height={item?.imageData?.height}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  )
}
