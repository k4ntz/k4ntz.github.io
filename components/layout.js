import Topbar from './topbar';
import Footer from './footer';
import ScrollToTop from './scrollToTop';

export default function Layout({ children }) {
    return (
        <>
            <Topbar />
            <main style={{ minHeight: 'calc(100vh - 100px)' }} aria-label='main'>
                {children}
            </main>
            <ScrollToTop />
            <Footer />
        </>
    );
}
