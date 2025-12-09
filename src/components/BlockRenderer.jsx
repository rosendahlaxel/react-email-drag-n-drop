import React from 'react';

export default function BlockRenderer({ block }) {
  const { type, props } = block;

  if (type === 'heading') {
    return (
      <div style={{ textAlign: props.align }}>
        <h2 style={{ fontSize: `${props.size}px`, margin: '0 0 6px', color: '#0f172a' }}>{props.text}</h2>
      </div>
    );
  }

  if (type === 'text') {
    return (
      <div style={{ textAlign: props.align }}>
        <p style={{ fontSize: `${props.size}px`, lineHeight: 1.6, color: '#1f2937', margin: 0 }}>{props.text}</p>
      </div>
    );
  }

  if (type === 'button') {
    return (
      <div style={{ textAlign: props.align }}>
        <a
          href={props.url}
          style={{
            display: 'inline-block',
            background: props.background,
            color: props.color,
            borderRadius: props.radius,
            padding: `${props.paddingY}px ${props.paddingX}px`,
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          {props.text}
        </a>
      </div>
    );
  }

  if (type === 'image') {
    return (
      <div style={{ textAlign: 'center' }}>
        <img
          src={props.url}
          alt={props.alt}
          style={{ width: props.width, borderRadius: props.radius, display: 'block', margin: '0 auto' }}
        />
      </div>
    );
  }

  if (type === 'divider') {
    return (
      <div style={{ margin: `${props.margin}px 0` }}>
        <hr style={{ borderColor: props.color, borderWidth: props.thickness }} />
      </div>
    );
  }

  if (type === 'spacer') {
    return <div style={{ height: props.height }} />;
  }

  return null;
}
