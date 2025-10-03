import React from 'react';

export default function Contact() {
  const containerStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '32px',
  };

  if (window.innerWidth >= 768) {
    containerStyle.gridTemplateColumns = '1fr 1fr';
  }


  return (
    <div>
      <h1>Hubungi Kami</h1>
      <div style={containerStyle}>
        <div>
          <h3>Informasi Kontak</h3>
          <p>
            <strong>Alamat:</strong><br />
            Jalan Teknologi No. 123, Jakarta, Indonesia
          </p>
          <p>
            <strong>Telepon:</strong><br />
            (021) 1234-5678
          </p>
          <p>
            <strong>Email:</strong><br />
            info@example.com
          </p>
        </div>
        <div>
          <h3>Lokasi Kami</h3>
          <div style={{ overflow: 'hidden', borderRadius: '8px', position: 'relative', width: '100%', height: '300px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d9994.719214839843!2d106.79957871232475!3d-6.209906478667786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNsKwMTInMzguMSJTIDEwNsKwNDcnNTkuOSJF!5e0!3m2!1sen!2sid!4v1759473630256!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Peta Lokasi"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
