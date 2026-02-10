
import React, { useState } from 'react';
import ValentineHome from './components/ValentineHome';
import SuccessPage from './components/SuccessPage';

const App: React.FC = () => {
  const [isAccepted, setIsAccepted] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {isAccepted ? (
        <SuccessPage />
      ) : (
        <ValentineHome onAccept={() => setIsAccepted(true)} />
      )}
    </div>
  );
};

export default App;
