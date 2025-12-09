import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { BLOCK_LIBRARY } from '../utils/blocks';

function PaletteItem({ type, label, description }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: { from: 'palette', template: { type } },
  });

  return (
    <button
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`palette-item ${isDragging ? 'is-dragging' : ''}`}
    >
      <div className="palette-item__title">{label}</div>
      <p className="muted small">{description}</p>
    </button>
  );
}

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div>
        <p className="eyebrow muted">Blocks</p>
        <div className="stack">
          {Object.entries(BLOCK_LIBRARY).map(([type, block]) => (
            <PaletteItem key={type} type={type} label={block.label} description={block.description} />
          ))}
        </div>
      </div>
      <div className="tip-card">
        <p className="tip-card__title">Pro tip</p>
        <p className="muted small">
          Drag blocks from here and drop them anywhere on the canvas. Reorder by dragging the handle on the left side
          of each block.
        </p>
      </div>
    </aside>
  );
}
