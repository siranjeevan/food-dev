import { memo } from 'react';
import safetyBg1 from '../../assets/P2-1.png';
import safetyBg2 from '../../assets/P2-2.png';
import safetyBg3 from '../../assets/P2-3.png';

const SAFETY_NOTICES = [
  'We only provide a platform to share or list food available in your area.',
  'We do not deliver, handle, or store food.',
  'Users are fully responsible for the quality, safety, and sharing of their food.',
  'We are not liable for any issues caused by consumption or exchange of food.'
];

const SafetyNoticeBackground = memo(() => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={safetyBg3} 
          alt="Safety background layer 1" 
          className="absolute inset-0 w-full h-full object-cover opacity-30" 
          loading="eager"
        />
        <img 
          src={safetyBg1} 
          alt="Safety background layer 2" 
          className="absolute inset-0 w-full h-full object-cover" 
          loading="eager" 
        />
        <img 
          src={safetyBg2} 
          alt="Safety background layer 3" 
          className="absolute top-60 -left-100 w-full h-full object-cover" 
          loading="lazy" 
        />
      </div>

      <div className="absolute top-12 left-8 md:top-60 md:left-20">
        <h1 className="text-black font-black text-6xl md:text-7xl lg:text-8xl xl:text-[80px] leading-none ml-16">
          SAFETY
        </h1>
        <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-[#91c130] to-[#00704a] font-black text-7xl md:text-8xl lg:text-9xl xl:text-[120px] leading-none -mt-2">
          NOTICE
        </h1>
      </div>
      
      <div className="absolute top-12 right-8 md:top-50 md:right-12 lg:right-16 xl:right-50 max-w-md lg:max-w-lg xl:max-w-xl">
        <div className="bg-green-200/15 backdrop-blur-sm shadow-2xl px-6 py-8 md:px-8 md:py-10 rounded-2xl">
          <ul className="list-disc list-inside space-y-4 text-lg md:text-xl font-semibold text-gray-800">
            {SAFETY_NOTICES.map((notice, index) => (
              <li key={index} className="leading-relaxed">
                {notice}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
});

SafetyNoticeBackground.displayName = 'SafetyNoticeBackground';

export default SafetyNoticeBackground;