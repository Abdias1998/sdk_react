
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center text-slate-500">
          &copy; {currentYear} Adinsi Abdias. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
