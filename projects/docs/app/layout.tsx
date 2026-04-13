import {ReactNode} from 'react';
import {Footer, Layout, Navbar} from 'nextra-theme-docs';
import {Head} from 'nextra/components';
import {getPageMap} from 'nextra/page-map';
import 'nextra-theme-docs/style.css';
import '../styles.css';

import {Logo, Footer as FooterContent, gitHost} from '../';

const isProd = process.env.NODE_ENV === 'production';

export const metadata = {
  description: 'Bitfiber NG Docs',
  openGraph: {
    title: 'Bitfiber NG Docs',
    description: 'Bitfiber NG Docs',
  },
  appleWebApp: {
    title: 'Bitfiber NG Docs',
  },
  // eslint-disable-next-line @typescript-eslint/naming-convention
  other: {'msapplication-TileColor': '#fff'},
};

export default async function RootLayout({children}: {children: ReactNode}) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
    >
      <head>
        <Head />
        <link
          rel="icon"
          type="image/x-icon"
          href={`${isProd ? '/ng' : ''}/assets/favicon.ico`}
        />
      </head>
      <body>
        <Layout
          pageMap={await getPageMap()}
          docsRepositoryBase={`${gitHost}tree/main/projects/docs`}
          sidebar={{
            defaultMenuCollapseLevel: 1,
            autoCollapse: false,
            toggleButton: true,
          }}
          feedback={{
            labels: 'feedback',
            content: 'Feedback',
            link: `${gitHost}issues`,
          }}
          navbar={
            <Navbar
              logo={<Logo />}
              projectLink={gitHost}
            />
          }
          footer={<Footer><FooterContent /></Footer>}
        >
          {children}
        </Layout>
      </body>
    </html>
  );
}
