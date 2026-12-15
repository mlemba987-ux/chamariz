/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState, type ReactNode} from 'react';
import {APIProvider} from '@vis.gl/react-google-maps';
import {AboutSection} from './components/AboutSection';
import {ExperienceSection} from './components/ExperienceSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HeroSection} from './components/HeroSection';
import {LocationSection} from './components/LocationSection';
import {MenuSection} from './components/MenuSection';
import {Navbar} from './components/Navbar';
import {ReservationSection} from './components/ReservationSection';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

function MapsProviderWrapper({
  apiKey,
  children,
}: {
  apiKey?: string;
  children: ReactNode;
}) {
  if (!apiKey) {
    return <>{children}</>;
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language="pt"
      region="AO"
      libraries={['marker', 'places']}
    >
      {children}
    </APIProvider>
  );
}

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const hasMapsApiKey = Boolean(GOOGLE_MAPS_API_KEY);

  return (
    <MapsProviderWrapper apiKey={GOOGLE_MAPS_API_KEY}>
      <div className="min-h-screen bg-[#0B0B0C] text-[#F5F0E6]">
        {quotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <MenuSection />
          <ExperienceSection />
          <GallerySection />
          <ReservationSection />
          <LocationSection hasMapsApiKey={hasMapsApiKey} />
        </main>
        <Footer />
      </div>
    </MapsProviderWrapper>
  );
}
