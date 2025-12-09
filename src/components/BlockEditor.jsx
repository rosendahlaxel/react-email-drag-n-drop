import React from 'react';
import { BLOCK_LIBRARY } from '../utils/blocks';

const alignmentOptions = [
  { label: 'Left', value: 'left' },
  { label: 'Center', value: 'center' },
  { label: 'Right', value: 'right' },
];

export default function BlockEditor({ block, onUpdate }) {
  if (!block) {
    return <div className="muted">Select any block to edit content, colors, and spacing.</div>;
  }

  const updateProp = (key, value) => {
    onUpdate({ ...block, props: { ...block.props, [key]: value } });
  };

  return (
    <div className="panel">
      <div>
        <h3 className="panel__title">{BLOCK_LIBRARY[block.type].label}</h3>
        <p className="muted small">{BLOCK_LIBRARY[block.type].description}</p>
      </div>

      {(block.type === 'heading' || block.type === 'text') && (
        <div className="panel__section">
          <label className="label">Copy</label>
          <textarea
            className="input"
            value={block.props.text}
            onChange={(e) => updateProp('text', e.target.value)}
            rows={block.type === 'heading' ? 2 : 4}
          />
          <label className="label">Font size</label>
          <input
            type="number"
            className="input"
            value={block.props.size}
            onChange={(e) => updateProp('size', Number(e.target.value) || 0)}
          />
          <div className="grid">
            {alignmentOptions.map((option) => (
              <button
                key={option.value}
                className={`chip ${block.props.align === option.value ? 'is-active' : ''}`}
                onClick={() => updateProp('align', option.value)}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {block.type === 'button' && (
        <div className="panel__section">
          <label className="label">Label</label>
          <input
            className="input"
            value={block.props.text}
            onChange={(e) => updateProp('text', e.target.value)}
          />
          <label className="label">URL</label>
          <input
            className="input"
            value={block.props.url}
            onChange={(e) => updateProp('url', e.target.value)}
          />
          <label className="label">Background color</label>
          <input
            type="color"
            className="input color"
            value={block.props.background}
            onChange={(e) => updateProp('background', e.target.value)}
          />
          <label className="label">Text color</label>
          <input
            type="color"
            className="input color"
            value={block.props.color}
            onChange={(e) => updateProp('color', e.target.value)}
          />
          <label className="label">Corner radius</label>
          <input
            type="number"
            className="input"
            value={block.props.radius}
            onChange={(e) => updateProp('radius', Number(e.target.value) || 0)}
          />
          <div className="grid">
            <div>
              <label className="label">Padding Y</label>
              <input
                type="number"
                className="input"
                value={block.props.paddingY}
                onChange={(e) => updateProp('paddingY', Number(e.target.value) || 0)}
              />
            </div>
            <div>
              <label className="label">Padding X</label>
              <input
                type="number"
                className="input"
                value={block.props.paddingX}
                onChange={(e) => updateProp('paddingX', Number(e.target.value) || 0)}
              />
            </div>
          </div>
          <div className="grid">
            {alignmentOptions.map((option) => (
              <button
                key={option.value}
                className={`chip ${block.props.align === option.value ? 'is-active' : ''}`}
                onClick={() => updateProp('align', option.value)}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {block.type === 'image' && (
        <div className="panel__section">
          <label className="label">Image URL</label>
          <input
            className="input"
            value={block.props.url}
            onChange={(e) => updateProp('url', e.target.value)}
          />
          <label className="label">Alt text</label>
          <input
            className="input"
            value={block.props.alt}
            onChange={(e) => updateProp('alt', e.target.value)}
          />
          <label className="label">Width</label>
          <input
            className="input"
            value={block.props.width}
            onChange={(e) => updateProp('width', e.target.value)}
            placeholder="e.g. 100% or 320px"
          />
          <label className="label">Corner radius</label>
          <input
            type="number"
            className="input"
            value={block.props.radius}
            onChange={(e) => updateProp('radius', Number(e.target.value) || 0)}
          />
        </div>
      )}

      {block.type === 'divider' && (
        <div className="panel__section">
          <label className="label">Color</label>
          <input
            type="color"
            className="input color"
            value={block.props.color}
            onChange={(e) => updateProp('color', e.target.value)}
          />
          <label className="label">Thickness (px)</label>
          <input
            type="number"
            className="input"
            value={block.props.thickness}
            onChange={(e) => updateProp('thickness', Number(e.target.value) || 0)}
          />
          <label className="label">Margin (px)</label>
          <input
            type="number"
            className="input"
            value={block.props.margin}
            onChange={(e) => updateProp('margin', Number(e.target.value) || 0)}
          />
        </div>
      )}

      {block.type === 'spacer' && (
        <div className="panel__section">
          <label className="label">Height (px)</label>
          <input
            type="number"
            className="input"
            value={block.props.height}
            onChange={(e) => updateProp('height', Number(e.target.value) || 0)}
          />
        </div>
      )}
    </div>
  );
}
