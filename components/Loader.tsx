import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-50/80 backdrop-blur-sm transition-opacity duration-500">
      <div className="scene">
        <div className="cube">
          {/* Front: සි */}
          <div className="cube__face cube__face--front bg-gradient-to-br from-purple-400 to-pink-500">
            <span className="char">සි</span>
          </div>
          {/* Back: ං */}
          <div className="cube__face cube__face--back bg-gradient-to-br from-pink-400 to-sky-500">
             <span className="char">ං</span>
          </div>
          {/* Right: හ */}
          <div className="cube__face cube__face--right bg-gradient-to-br from-sky-400 to-purple-500">
             <span className="char">හ</span>
          </div>
          {/* Left: ල */}
          <div className="cube__face cube__face--left bg-gradient-to-br from-purple-500 to-pink-400">
            <span className="char">ල</span>
          </div>
          {/* Top: 😎 */}
          <div className="cube__face cube__face--top bg-gradient-to-br from-pink-500 to-sky-400">
            <span className="char">😎</span>
          </div>
          {/* Bottom: ❤️ */}
          <div className="cube__face cube__face--bottom bg-gradient-to-br from-sky-500 to-purple-400">
            <span className="char">❤️</span>
          </div>
        </div>
      </div>
      {/* Loading Progress Bar */}
      <div className="mt-8 progress-bar">
        <div className="progress-bar__fill"></div>
      </div>
    </div>
  );
};

export default Loader;