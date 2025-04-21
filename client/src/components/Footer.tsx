import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-10 text-center">
      <div className="container mx-auto px-6">
        <p className="text-slate-600 dark:text-slate-400">
          &copy; {currentYear} Rakesh. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
