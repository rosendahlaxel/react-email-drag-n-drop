import React from 'react';
import { BlockType, EmailLayout, SelectionPath } from '../model/layoutTypes';
import { renderBlockNode } from '../render/renderWithReactEmail';

export type DragPayload =
  | { kind: 'new-block'; blockType: BlockType }
  | { kind: 'move-block'; path: SelectionPath; index: number }
  | { kind: 'new-section'; columns: number };

interface CanvasProps {
  layout: EmailLayout;
  selected: SelectionPath | null;
  onSelect: (path: SelectionPath | null) => void;
  onDrop: (payload: DragPayload, target: { sectionId?: string; columnId?: string; index?: number }) => void;
  onRemoveSection: (sectionId: string) => void;
  onMoveSection: (sectionId: string, direction: 'up' | 'down') => void;
}

const parsePayload = (event: React.DragEvent): DragPayload | null => {
  const data = event.dataTransfer.getData('application/json');
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch (err) {
    console.error('Invalid drag payload', err);
    return null;
  }
};

const Canvas: React.FC<CanvasProps> = ({ layout, selected, onSelect, onDrop, onRemoveSection, onMoveSection }) => {
  return (
    <div
      className="canvas"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const payload = parsePayload(e);
        if (!payload) return;
        if (payload.kind === 'new-section') {
          onDrop(payload, {});
        }
      }}
    >
      {layout.sections.map((section, sectionIndex) => (
        <div key={section.id} className="section-card">
          <div className="section-toolbar">
            <span>Section {sectionIndex + 1} • {section.columns.length} column(s)</span>
            <div className="section-actions">
              <button onClick={() => onMoveSection(section.id, 'up')} disabled={sectionIndex === 0}>↑</button>
              <button onClick={() => onMoveSection(section.id, 'down')} disabled={sectionIndex === layout.sections.length - 1}>↓</button>
              <button onClick={() => onRemoveSection(section.id)}>Remove</button>
            </div>
          </div>
          <div className="section-columns">
            {section.columns.map((column) => (
              <div
                key={column.id}
                className="column"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const payload = parsePayload(e);
                  if (!payload) return;
                  onDrop(payload, { sectionId: section.id, columnId: column.id, index: column.blocks.length });
                }}
              >
                {column.blocks.map((block, blockIndex) => (
                  <div
                    key={block.id}
                    className={`block-wrapper ${
                      selected && selected.blockId === block.id ? 'block-selected' : ''
                    }`}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData(
                        'application/json',
                        JSON.stringify({ kind: 'move-block', path: { sectionId: section.id, columnId: column.id, blockId: block.id }, index: blockIndex }),
                      );
                    }}
                    onClick={() => onSelect({ sectionId: section.id, columnId: column.id, blockId: block.id })}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const payload = parsePayload(e);
                      if (!payload) return;
                      onDrop(payload, { sectionId: section.id, columnId: column.id, index: blockIndex });
                    }}
                  >
                    <div className="block-label">{block.type.toUpperCase()}</div>
                    <div className="block-preview">{renderBlockNode(block)}</div>
                  </div>
                ))}
                <div className="drop-hint">Drop here</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Canvas;
