
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import PaymentDemo from './components/PaymentDemo';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 sm:py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <PaymentDemo />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
