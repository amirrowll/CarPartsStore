import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PinpartSocialToolbarFinal from '../components/PinpartSocialToolbarFinal';

const MainLayout = () => {
  const { pathname } = useLocation();
  const isCatalogsPage = pathname === '/catalogs' || pathname === '/catalog';

  return (
    <div className="min-h-screen flex flex-col w-full max-w-full overflow-x-clip">
      <Navbar />
      <main className="flex-grow w-full min-w-0">
        <Outlet />
      </main>
      <Footer />
      {!isCatalogsPage && <PinpartSocialToolbarFinal />}
    </div>
  );
};

export default MainLayout;