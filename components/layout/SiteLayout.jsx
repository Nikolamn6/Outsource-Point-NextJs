import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import ContactStrip from '@/components/layout/ContactStrip';
import ScrollToTopButton from '@/components/ScrollToTopButton';

// Server component shell. Renders interactive children (Navigation, the
// floating scroll-to-top button) which are client components themselves.
const SiteLayout = ({ children, showContactStrip = true }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">{children}</main>
      {showContactStrip && <ContactStrip />}
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default SiteLayout;
