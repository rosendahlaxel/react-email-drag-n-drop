import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import BlockRenderer from './BlockRenderer';

export default function SortableBlock({ block, isSelected, onSelect, onRemove }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: block.id,
    data: { from: 'canvas' },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`block ${isSelected ? 'is-selected' : ''} ${isDragging ? 'is-dragging' : ''}`}
    >
      <button className="block__handle" {...attributes} {...listeners} aria-label="Drag block">
        ≡
      </button>
      <div className="block__actions">
        <button onClick={onSelect} className="ghost">Edit</button>
        <button onClick={onRemove} className="ghost danger">
          Delete
        </button>
      </div>
      <div onClick={onSelect} role="presentation">
        <BlockRenderer block={block} />
      </div>
    </div>
  );
}
