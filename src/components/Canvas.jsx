import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import SortableBlock from './SortableBlock';

export default function Canvas({ blocks, selectedId, onSelect, onRemove }) {
  const { setNodeRef, isOver } = useDroppable({ id: 'canvas' });

  return (
    <div className="canvas">
      <div className="canvas__inner">
        <div ref={setNodeRef} className={`canvas__dropzone ${isOver ? 'is-active' : ''}`}>
          <SortableContext items={blocks.map((block) => block.id)} strategy={verticalListSortingStrategy}>
            <div className="canvas__stack">
              {blocks.map((block) => (
                <SortableBlock
                  key={block.id}
                  block={block}
                  isSelected={selectedId === block.id}
                  onSelect={() => onSelect(block.id)}
                  onRemove={() => onRemove(block.id)}
                />
              ))}
              {blocks.length === 0 && <div className="empty">Drag blocks here to start designing.</div>}
            </div>
          </SortableContext>
        </div>
      </div>
    </div>
  );
}
