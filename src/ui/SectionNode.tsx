import React from 'react';

/** Pequeno marcador na fronteira entre seções, para dar continuidade visual. */
export function SectionNode() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 12,
        height: 12,
        borderRadius: 9999,
        background: '#FFFFFF',
        border: '2px solid #3D8BF7',
        zIndex: 2,
      }}
    />
  );
}
