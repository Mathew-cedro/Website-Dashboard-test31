import React from 'react';

const ApiKeyWarning: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-bg-primary text-text-primary p-4">
      <div className="max-w-2xl w-full bg-bg-secondary p-8 rounded-lg shadow-2xl border border-red-500/30 text-center animate-fade-in">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-500/10 mb-6">
          <svg
            className="h-10 w-10 text-red-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
          Gemini API Key is Missing
        </h1>
        <p className="mt-4 text-base sm:text-lg text-text-secondary">
          To bring this dashboard to life, you need to provide a valid Gemini API key.
        </p>
        <div className="mt-6 text-left bg-bg-primary p-4 rounded-lg border border-border-primary">
          <p className="font-semibold text-text-primary">Action Required:</p>
          <ol className="list-decimal list-inside mt-2 space-y-2 text-sm text-text-secondary">
            <li>Go to your project settings on your hosting platform.</li>
            <li>Find the section for "Environment Variables".</li>
            <li>
              Add a new variable named{' '}
              <code className="bg-bg-secondary text-primary font-mono p-1 rounded">
                API_KEY
              </code>
              .
            </li>
            <li>Paste your Gemini API key as the value and save.</li>
            <li>Redeploy your application for the changes to take effect.</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyWarning;
