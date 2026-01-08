import Image from 'next/image'
import * as IMG from '@/configs/images'

type Iprops = {
  className?: string
}

function Header({ className = '' }: Iprops) {
  return (
    <>
      <main
        className={`mx-3 mt-5 ${className}
`}
      >
        <Image src={IMG.FreeWifi} alt='' width={178} />
      </main>
    </>
  )
}

export default Header
