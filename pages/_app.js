import 'bootstrap/dist/css/bootstrap.css';
import '@/styles/globals.css'
import Layout from '@/components/layout';
import Head from 'next/head';
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { SITE_NAME, DEFAULT_DESCRIPTION, DEFAULT_IMAGE, SITE_URL } from '@/components/seo';
import config, { features, theme, themeCss } from '@/lib/content';
const customThemeCss = themeCss();
// JSON.stringify quotes the family name; '<' is escaped so the value can't close the <style> element.
const themeFontCss = `:root{--font-heading:${JSON.stringify(theme.headingFont).replace(/</g, '\\3c ')};}`;

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const isPopStateRef = useRef(false);

  useEffect(() => {
    router.beforePopState(() => {
      isPopStateRef.current = true;
      return true;
    });
    return () => {
      router.beforePopState(() => true);
    };
  }, [router]);

  // Clear homepage scroll-snap before route transitions, reset scroll to top on forward
  // navigations, and recover gracefully when an open tab has a stale Next.js buildId.
  useEffect(() => {
    const handleRouteChangeStart = (url, { shallow } = {}) => {
      if (shallow || typeof window === 'undefined' || typeof document === 'undefined') return;
      const nextPath = (url || '').split('#')[0].split('?')[0] || '/';
      if (nextPath === '/' && window.location.pathname === '/') return;
      document.documentElement.classList.remove('home-snap-enabled', 'has-expanded-cv');
    };
    const handleRouteChangeError = (err, url) => {
      isPopStateRef.current = false;
      if (typeof window === 'undefined') return;
      if (err?.cancelled) {
        if (typeof document !== 'undefined' && document.querySelector('.home-snap-page')) {
          document.documentElement.classList.add('home-snap-enabled');
          const hasExpanded = Boolean(
            document.querySelector('#pane-4 .snap-expand-btn[aria-expanded="true"]')
          );
          document.documentElement.classList.toggle('has-expanded-cv', hasExpanded);
        }
        return;
      }
      if (!url) return;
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
    const handleRouteChangeComplete = (url, { shallow } = {}) => {
      const wasPopState = isPopStateRef.current;
      isPopStateRef.current = false;
      if (typeof window === 'undefined' || !url) return;
      if (!shallow && !wasPopState && !url.includes('#')) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
      try {
        window.sessionStorage.removeItem(`stale-nav-retry:${url}`);
      } catch {
        // ignore storage restrictions
      }
    };
    router.events.on('routeChangeStart', handleRouteChangeStart);
    router.events.on('routeChangeError', handleRouteChangeError);
    router.events.on('routeChangeComplete', handleRouteChangeComplete);
    return () => {
      router.events.off('routeChangeStart', handleRouteChangeStart);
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
