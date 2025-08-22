import React, { useState, useCallback, useEffect } from 'react';
import { transliterate } from './services/transliterationService';
import Header from './components/Header';
import TextAreaInput from './components/TextAreaInput';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [englishText, setEnglishText] = useState<string>('');
  const [sinhalaText, setSinhalaText] = useState<string>('');
  const [copySuccess, setCopySuccess] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500); // Display loader for 2.5 seconds

    return () => clearTimeout(timer);
  }, []);


  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newEnglishText = e.target.value;
    setEnglishText(newEnglishText);
    const newSinhalaText = transliterate(newEnglishText);
    setSinhalaText(newSinhalaText);
  };

  const handleCopyToClipboard = useCallback(() => {
    if (sinhalaText) {
      navigator.clipboard.writeText(sinhalaText).then(() => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000); // Reset after 2 seconds
      });
    }
  }, [sinhalaText]);

  const handleClearInput = useCallback(() => {
    setEnglishText('');
    setSinhalaText('');
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <main className="relative min-h-screen overflow-hidden p-4 sm:p-6 lg:p-8 text-slate-800 bg-slate-50">
      {/* Background Blobs */}
      <div className="absolute top-0 -left-40 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob"></div>
      <div className="absolute top-0 -right-40 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-16 left-20 w-96 h-96 bg-sky-200 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob animation-delay-4000"></div>
      
      <div className="relative max-w-6xl mx-auto z-10">
        <Header />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          
          <div>
            <TextAreaInput
              id="english-input"
              label="English (Singlish)"
              value={englishText}
              onChange={handleInputChange}
              placeholder="e.g., oyata kohomada"
              onClear={handleClearInput}
              showClear={englishText.length > 0}
            />
            <p className="text-right text-xs text-slate-500 mt-1.5 pr-1">
              {englishText.length} characters
            </p>
          </div>

          <div>
            <TextAreaInput
              id="sinhala-output"
              label="Sinhala (සිංහල)"
              value={sinhalaText}
              isReadOnly={true}
              placeholder="e.g., ඔයාට කොහොමද"
              lang="si"
              onCopy={handleCopyToClipboard}
              showCopy={sinhalaText.length > 0}
              copySuccess={copySuccess}
            />
             <p className="text-right text-xs text-slate-500 mt-1.5 pr-1">
              {sinhalaText.length} characters
            </p>
          </div>
        </div>
         <footer className="text-center mt-12 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Singlish to Sinhala Transliteration Tool.</p>
          <p className="mt-2 animate-fade-in-up">
            Designed & Developed by{' '}
            <a href="#" className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500" onClick={(e) => e.preventDefault()}>
              SAVI
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
};

export default App;