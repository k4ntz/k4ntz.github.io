import 'bootstrap/dist/css/bootstrap.css';
import '@/styles/globals.css'
import Layout from '@/components/layout';
import Head from 'next/head';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { SITE_NAME, DEFAULT_DESCRIPTION, DEFAULT_IMAGE, SITE_URL } from '@/components/seo';
import config, { features, theme, themeCss } from '@/lib/content';
const customThemeCss = themeCss();
// JSON.stringify quotes the family name; '<' is escaped so the value can't close the <style> element.
const themeFontCss = `:root{--font-heading:${JSON.stringify(theme.headingFont).replace(/</g, '\\3c ')};}`;

export default function App({ Component, pageProps }) {
  const router = useRouter();

  // Recover gracefully when an open tab has a stale Next.js buildId after a fresh static deploy.
  useEffect(() => {
    const handleRouteChangeError = (err, url) => {
      if (err?.cancelled || typeof window === 'undefined' || !url) return;
      try {
        const key = `stale-nav-retry:${url}`;
        if (!window.sessionStorage.getItem(key)) {
          window.sessionStorage.setItem(key, '1');
          window.location.assign(url);
        }
      } catch {
        window.location.assign(url);
      }
    };
    const handleRouteChangeComplete = (url) => {
      if (typeof window === 'undefined' || !url) return;
      try {
        window.sessionStorage.removeItem(`stale-nav-retry:${url}`);
      } catch {
        // ignore storage restrictions
      }
    };
    router.events.on('routeChangeError', handleRouteChangeError);
    router.events.on('routeChangeComplete', handleRouteChangeComplete);
    return () => {
      router.events.off('routeChangeError', handleRouteChangeError);
      router.events.off('routeChangeComplete', handleRouteChangeComplete);
    };
  }, [router.events]);

  return (
    <>
      <Head>
        {/* dangerouslySetInnerHTML: React escapes quotes in <style> text children during SSR, which breaks the CSS. */}
        <style key="theme-font" dangerouslySetInnerHTML={{ __html: themeFontCss }} />
        {customThemeCss && <style key="theme-colors" dangerouslySetInnerHTML={{ __html: customThemeCss }} />}
        {/* Defaults; individual pages override these via <Seo /> (same keys). */}
        <title key="title">{SITE_NAME}</title>
        <meta key="description" name="description" content={DEFAULT_DESCRIPTION} />
        <meta key="og:type" property="og:type" content="website" />
        <meta key="og:site_name" property="og:site_name" content={SITE_NAME} />
        <meta key="og:title" property="og:title" content={SITE_NAME} />
        <meta key="og:description" property="og:description" content={DEFAULT_DESCRIPTION} />
        <meta key="og:url" property="og:url" content={SITE_URL + '/'} />
        <meta key="og:image" property="og:image" content={DEFAULT_IMAGE} />
        <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
        <meta key="twitter:title" name="twitter:title" content={SITE_NAME} />
        <meta key="twitter:description" name="twitter:description" content={DEFAULT_DESCRIPTION} />
        <meta key="twitter:image" name="twitter:image" content={DEFAULT_IMAGE} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="icon" href={config.favicon || "/images/favicon.ico"} />
        {features.blogs && <link rel="alternate" type="application/rss+xml" title={`${SITE_NAME} — Blog`} href="/rss.xml" />}
      </Head>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  )
}
