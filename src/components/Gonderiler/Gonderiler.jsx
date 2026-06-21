import React from 'react';
import Gonderi from './Gonderi';
import './Gonderiler.css';

const Gonderiler = (props) => {
  const { gonderiler, gonderiyiBegen } = props;
  /* Adım 1: Bu component kullanıldığı yere bakarak hangi propları almalıyız. */

  return (
    <div className="posts-container-wrapper">
      {/* Adım 2:  Burada bir sorun var gibi. gönderiler için burada bir map yapalım. hangi propları göndermeliyiz */}
      {gonderiler.map((gonderi, index) => {
        return (
          <Gonderi
            key={index}
            gonderi={gonderi}
            gonderiyiBegen={gonderiyiBegen}
          />
        );
      })}
    </div>
  );
};

export default Gonderiler;
