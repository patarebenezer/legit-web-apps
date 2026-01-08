import { Html, Head, Main, NextScript } from 'next/document'
import classNames from 'classnames'

export default function Document() {
  return (
    <Html lang='en'>
      <Head />
      <body
        style={{ backdropFilter: 'blur(44px)' }}
        className={classNames('bg-scaffold-100 font-Satoshi text-white-100', {
          'debug-screens': false
        })}
      >
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
