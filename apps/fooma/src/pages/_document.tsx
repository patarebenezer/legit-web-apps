import { Html, Head, Main, NextScript } from 'next/document'
import classNames from 'classnames'

const Document = () => (
  <Html lang='en' className='scroll-smooth' style={{ scrollBehavior: 'smooth' }}>
    <Head>
      <meta name='theme-color' content='rgba(6, 13, 44, 1)' />
      <link rel='preconnect' href='https://fonts.gstatic.com' />
      <link
        rel='stylesheet'
        href='https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap'
      />
      <link rel='shortcut icon' href='/favicon.ico' />
      <link rel='apple-touch-icon' sizes='180x180' href='/apple-touch-icon.png' />
      <link rel='icon' type='image/png' sizes='32x32' href='/favicon-32x32.png' />
      <link rel='icon' type='image/png' sizes='16x16' href='/favicon-16x16.png' />
      <link rel='manifest' href='/site.webmanifest' />
      <link rel='mask-icon' href='/safari-pinned-tab.svg' color='#5bbad5' />
      <meta name='msapplication-TileColor' content='#da532c' />
      <meta name='theme-color' content='#ffffff' />
      <script async src={`https://www.googletagmanager.com/gtag/js?id=G-6GZV7M4F82`} />
      <script
        async
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag("js", new Date());

            gtag("config", "G-6GZV7M4F82",{
              page_path:window.location.pathname,
            });`
        }}
      />
    </Head>
    <body
      className={classNames('bg-scaffold-100 font-Satoshi', {
        'debug-screens': process.env.NODE_ENV === 'development'
      })}
    >
      <Main />
      <NextScript />
    </body>
  </Html>
)

export default Document
