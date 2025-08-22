import React from 'react';

interface TextAreaInputProps {
  id: string;
  label: string;
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string;
  isReadOnly?: boolean;
  lang?: string;
  hasError?: boolean;
  showCopy?: boolean;
  copySuccess?: boolean;
  onCopy?: () => void;
  showClear?: boolean;
  onClear?: () => void;
}

const ActionButton: React.FC<{
  onClick?: () => void;
  'aria-label': string;
  title: string;
  children: React.ReactNode;
}> = ({ onClick, children, ...props }) => (
  <button
    type="button"
    onClick={onClick}
    className="p-2 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-purple-500 transition-colors"
    {...props}
  >
    {children}
  </button>
);


const TextAreaInput: React.FC<TextAreaInputProps> = ({
  id,
  label,
  value,
  onChange,
  placeholder,
  isReadOnly = false,
  lang = 'en',
  hasError = false,
  showCopy = false,
  copySuccess = false,
  onCopy,
  showClear = false,
  onClear,
}) => {
  const hasActions = showCopy || showClear;
  
  const containerBaseClasses = "relative w-full p-[2px] rounded-xl transition-all duration-300";
  const containerGradientClasses = "bg-gradient-to-r from-sky-500 via-purple-500 to-pink-500";
  
  return (
    <div className="flex flex-col space-y-2">
      <label
        htmlFor={id}
        className="text-md font-semibold text-slate-700"
      >
        {label}
      </label>
      <div className={`group ${containerBaseClasses} focus-within:animated-gradient-border focus-within:shadow-2xl focus-within:shadow-purple-500/20`}>
        <div className={`relative w-full h-full bg-slate-50 rounded-[10px] group-focus-within:bg-white transition-colors duration-300`}>
          <textarea
            id={id}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            readOnly={isReadOnly}
            lang={lang}
            className={`w-full h-64 md:h-80 p-4 rounded-[10px] transition-all duration-300 text-lg resize-none bg-transparent focus:outline-none ${hasActions ? 'pb-14' : ''} ${isReadOnly ? 'cursor-default' : ''}`}
            spellCheck="false"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
          />
          {hasActions && (
            <div className="absolute bottom-2 right-2 flex items-center space-x-1">
              {showClear && (
                 <ActionButton onClick={onClear} aria-label="Clear text" title="Clear text">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                     <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                   </svg>
                 </ActionButton>
              )}
               {showCopy && (
                 <ActionButton onClick={onCopy} aria-label="Copy to clipboard" title={copySuccess ? "Copied!" : "Copy to clipboard"}>
                  {copySuccess ? (
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                       <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                     </svg>
                  ) : (
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                       <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                     </svg>
                  )}
                 </ActionButton>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TextAreaInput;