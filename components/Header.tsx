
import React from 'react';

const GithubIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className={className}>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

const NpmIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" className={className}>
        <path d="M0 0h256v256H0z" fill="none"/>
        <path d="M216 40H40a16 16 0 0 0-16 16v144a16 16 0 0 0 16 16h176a16 16 0 0 0 16-16V56a16 16 0 0 0-16-16zm-16 144H64V72h136z" opacity=".2"/>
        <path d="M216 32H40a24 24 0 0 0-24 24v144a24 24 0 0 0 24 24h176a24 24 0 0 0 24-24V56a24 24 0 0 0-24-24zm8 168a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8V56a8 8 0 0 1 8-8h176a8 8 0 0 1 8 8zM176 96v56h-16V96zm-48 0v64H88V96z"/>
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-bold text-slate-900">
            FeexPay SDK Showcase
          </div>
          <nav className="flex items-center space-x-6">
            <a href="https://github.com/Abdias1998/sdk_react" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-blue-700 transition-colors duration-300 flex items-center space-x-2">
              <GithubIcon className="w-6 h-6" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a href="https://www.npmjs.com/package/@feexpay/react-sdk?activeTab=readme" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-blue-700 transition-colors duration-300 flex items-center space-x-2">
              <NpmIcon className="w-6 h-6" />
              <span className="hidden sm:inline">NPM Package</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
