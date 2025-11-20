import { memo } from 'react';
import J1 from '../../assets/1.png';
import J2 from '../../assets/2.png';
import J3 from '../../assets/3.png';
import J4 from '../../assets/4.png';

const BACKGROUND_IMAGES = [
  { src: J1, alt: 'Background layer 1' },
  { src: J2, alt: 'Background layer 2' },
  { src: J3, alt: 'Background layer 3' },
  { src: J4, alt: 'Background layer 4' }
];

const BackgroundImages = memo(() => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {BACKGROUND_IMAGES.map((image, index) => (
        <img
          key={index}
          src={image.src}
          alt={image.alt}
          className="absolute inset-0 w-full h-full object-cover"
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      ))}
    </div>
  );
});

BackgroundImages.displayName = 'BackgroundImages';

export default BackgroundImages;