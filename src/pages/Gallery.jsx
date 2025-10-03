import React from 'react';
import image1 from '../assets/images/gallery-1.jpeg';
import image2 from '../assets/images/gallery-2.jpeg';
import image3 from '../assets/images/gallery-3.jpeg';
import image4 from '../assets/images/gallery-4.jpeg';
import image5 from '../assets/images/gallery-5.jpeg';

export default function Gallery() {
  const images = [
    image1,
    image2,
    image3,
    image4,
    image5
  ];

  const galleryStyles = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '16px',
    marginTop: '24px',
  };

  const imageContainerStyles = {
    overflow: 'hidden',
    borderRadius: '8px',
  };

  const imageStyles = {
    width: '100%',
    height: 'auto',
    display: 'block',
  };

  return (
    <div>
      <h1>Gallery</h1>
      <div style={galleryStyles}>
        {images.map((src, index) => (
          <div key={index} style={imageContainerStyles}>
            <img src={src} alt={`Kegiatan ${index + 1}`} style={imageStyles} />
          </div>
        ))}
      </div>
    </div>
  );
}
