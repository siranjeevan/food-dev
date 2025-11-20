import { memo } from 'react';
import LogoFood from '../../assets/LogoFood1.png';

const HomePage = memo(() => {
  return (
    <div className="relative w-full h-screen overflow-hidden text-[white]">
      <button className='absolute top-8 right-8 bg-[#91c130] hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl z-20'>
        Contact Us
      </button>
      
      <div>
        <div className='mt-10 ml-15'>
          <h1 className='font-bold  tracking-[2px] text-[65px] text-[white]'>FOOD</h1>
          <h1 className='font-extrabold tracking-[5px] text-[80px] -mt-10 text-[#91c130]'>SAVING</h1>
        </div>
        <div className='font-bold w-83 ml-15 mt-5 text-[19px]'>
          <ul className='list-disc'>
            <li className='mb-6'>A platform connecting households, small sellers, and NGOs to prevent food waste and feed people instantly.</li>
            <li className='mb-6'>We connect you to others. Donor/seller is responsible for food quality. Always check before consuming.</li>
            <li className='mb-6'>We only connect users — we don't deliver, handle, or store any food.</li>
          </ul>
        </div>
        <div className='absolute -top-50 right-40'>
          <div className='relative w-300 h-300'>
            <img src={LogoFood} className='w-300 h-auto absolute top-87 left-143 transform -translate-x-1/2 -translate-y-1/2 z-10' />
            <div className=''>
              <svg className='absolute inset-0 ml-105 mt-47 w-75 h-73' style={{animation: 'spin 20s linear infinite'}}>
                <defs>
                  <path id="circle" d="M 150,150 m -120,0 a 120,120 0 1,1 240,0 a 120,120 0 1,1 -240,0" />
                </defs>
                <text className='fill-white text-[20.5px] font-semibold'>
                  <textPath href="#circle">
                    • Stop Food Waste • Share What You Can • Support Your Neighborhood •
                  </textPath>
                </text>
              </svg>

            </div>
          </div>
        </div>
        <div>
          <h1 className='text-[30px] font-black font ml-60 mt-23'>
            ♻️ Stop Food Waste. 🤝 Share. 💰 Sell. ❤️ Help Your Community.
          </h1>
        </div>
      </div>
    </div>
  );
});

HomePage.displayName = 'HomePage';

export default HomePage;