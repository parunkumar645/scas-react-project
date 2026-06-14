import React, { useState } from 'react';

const EventHandeling = () => {
  const [dark, setDark] = useState(false);

  return (
    <div
      style={{
        backgroundColor: dark ? 'black' : 'white',
        color: dark ? 'white' : 'black',
        height: '100vh',
        padding: '20px'
      }}
    >
      <h1>{dark ? 'Dark Theme' : 'Light Theme'}</h1>

      <button onClick={() => setDark(!dark)}>
        Change Theme
      </button>
    </div>
  );
};

export default EventHandeling;