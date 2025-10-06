import React from 'react';
import SearchBar from './SearchBar';

interface HeaderProps {
    pageTitle: string;
}

const Header: React.FC<HeaderProps> = ({ pageTitle }) => {
  return (
    <header className="bg-bg-secondary p-4 sm:p-6 border-b border-border-primary shadow-sm">
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
              {pageTitle}
            </h1>
            <p className="text-text-secondary mt-1 text-sm sm:text-base">
                {pageTitle === 'Dashboard' ? 'Your Appointment Data, Visualized in Real-Time' : 'Manage your application settings'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <SearchBar />
            <div className="flex items-center gap-2 bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-sm font-semibold">
                <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                Live
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
