import React from 'react'

import { HomepageBanner } from './sections/Banner'
import { Masonry } from './sections/Masonry'
import { Brand } from './sections/Brand'
import Container from '@/components/Layouts/Container'
import { AnimatedHero } from './sections/AnimatedHero'
import { AnimatedFoomaApp } from './sections/AnimatedFoomaApp'
// import { AnimatedFluidBackground } from './sections/AnimatedFluidBackground'

export default function Home() {
  return (
    <main className='flex flex-col'>
      <Container>
        <AnimatedHero />
      </Container>

      <Container>
        <AnimatedFoomaApp />
      </Container>

      {/* <AnimatedFluidBackground /> */}

      <Container className='flex flex-col space-y-6 my-8'>
        <HomepageBanner />
        <Masonry />
        <Brand />
      </Container>
    </main>
  )
}
