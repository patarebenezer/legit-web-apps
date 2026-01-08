import React from 'react';
import { Html, Head, Main, NextScript } from 'next/document';

const Document = () => {
  return (
    <Html>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          name="description"
          content="Empower your team with our Smart Staff application. Stay informed about ongoing campaigns and efficiently manage tasks. Streamline communication and enhance productivity for your staff."
        />

        <link rel="shortcut icon" href="/favicon.ico" />
        {/* <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600;700&display=swap"
          rel="stylesheet"
        /> */}
      </Head>
      <body className="font-Satoshi">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
};

export default Document;
