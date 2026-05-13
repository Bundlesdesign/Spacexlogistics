import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Notifications } from './components/Notifications';
import { FleetGrid } from './components/FleetGrid';
import { SocialFeed } from './components/SocialFeed';
import { VideoEmbed } from './components/VideoEmbed';
import { FulfillmentForm } from './components/FulfillmentForm';
import { Footer } from './components/Footer';
import { sendVisitNotification } from './services/emailService';

export default function App() {
  const [selectedModel, setSelectedModel] = useState<string | undefined>();

  useEffect(() => {
    sendVisitNotification();
  }, []);

  const handleModelSelect = (model: string) => {
    setSelectedModel(model);
    // Scroll to form
    const formElement = document.getElementById('fulfillment');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-space-black overflow-x-hidden selection:bg-tesla-red/30">
      <Notifications />
      <Header />
      
      <main>
        <FleetGrid onSelect={handleModelSelect} />
        
        <div className="relative py-24 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-tesla-red/20 to-transparent z-0" />
          <SocialFeed />
        </div>

        <VideoEmbed />
        
        <FulfillmentForm selectedModel={selectedModel} />
      </main>

      <Footer />
    </div>
  );
}
