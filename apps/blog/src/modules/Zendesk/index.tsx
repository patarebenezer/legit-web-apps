import { NextPageWithLayout } from '@/types'
import { ReactElement } from 'react'
import ZendeskPageBase from '@/components/Layouts/ZendeskPageBase'
import Head from 'next/head'

const LandingBlog: NextPageWithLayout = () => {
  return (
    <Head>
      <script
        id='ze-snippet'
        src='https://static.zdassets.com/ekr/snippet.js?key=1d4febfd-a45f-4f22-80e0-42f29af91445'
        defer
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.onload = function () {
              zE(function() {
                zE.activate();
              });
            };
          `
        }}
        defer
      />
    </Head>
  )
}

LandingBlog.getLayout = function getLayout(page: ReactElement) {
  return <ZendeskPageBase>{page}</ZendeskPageBase>
}

export default LandingBlog
