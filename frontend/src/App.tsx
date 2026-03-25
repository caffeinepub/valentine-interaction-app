import { useState } from 'react';
import QuestionScreen from './components/QuestionScreen';
import ProposalScreen from './components/ProposalScreen';
import SuccessScreen from './components/SuccessScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState<'question' | 'proposal' | 'success'>('question');

  const handleFirstYesClick = () => {
    setCurrentScreen('proposal');
  };

  const handleSecondYesClick = () => {
    setCurrentScreen('success');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {currentScreen === 'question' && (
        <QuestionScreen onYesClick={handleFirstYesClick} />
      )}
      {currentScreen === 'proposal' && (
        <ProposalScreen onYesClick={handleSecondYesClick} />
      )}
      {currentScreen === 'success' && (
        <SuccessScreen />
      )}
    </div>
  );
}

export default App;
