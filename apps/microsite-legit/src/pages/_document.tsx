import { Html, Head, Main, NextScript } from 'next/document'
import classNames from 'classnames'
const Document = () => (
  <Html>
    <Head>
      <meta name='theme-color' content='#75aea9' />
      <link href='https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200&display=swap' rel='stylesheet' />
      <link
        rel='shortcut icon'
        href='https://www.ismaya.com/themes/ismaya-cms/assets/ico/favicon.ico'
        type='image/x-icon'
      ></link>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=G-F4J47S1858`} />
      <script
        async
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag("js", new Date());

            gtag("config", "G-F4J47S1858",{
              page_path:window.location.pathname,
            });`
        }}
      />
    </Head>
    <body
      className={classNames({
        'debug-screens': process.env.NODE_ENV === 'development'
      })}
    >
      <Main />
      <NextScript />
    </body>
  </Html>
)

export default Document
