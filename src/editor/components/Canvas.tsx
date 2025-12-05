import React, { useMemo } from 'react';
import { Button as EmailButton, Img, Section as EmailSection, Column as EmailColumn, Text } from '@react-email/components';
import { BlockType, EmailLayout, EmailBlock, TextBlock, ImageBlock, ButtonBlock, DividerBlock } from '../model/layoutTypes';

const BlockPreview = ({ block }: { block: EmailBlock }) => {
  switch (block.type) {
    case 'text': {
      const t = block as TextBlock;
      return <Text style={{ fontSize: t.fontSize ?? 16, color: t.color }}>{t.content}</Text>;
    }
    case 'image': {
      const i = block as ImageBlock;
      return <Img src={i.url} alt={i.alt ?? 'Image'} width={i.width ?? 400} />;
    }
    case 'button': {
      const b = block as ButtonBlock;
      return (
        <EmailButton href={b.href} style={{ backgroundColor: b.backgroundColor ?? '#2563eb', color: b.color ?? '#ffffff' }}>
          {b.label}
        </EmailButton>
      );
    }
    case 'divider': {
      const d = block as DividerBlock;
      return <hr style={{ height: d.height ?? 1, background: d.color ?? '#e5e7eb', border: 'none' }} />;
    }
    case 'header':
      return <strong>Header with logo/nav</strong>;
    case 'footer':
      return <small>Footer area</small>;
    default:
      return null;
  }
};

type CanvasProps = {
  layout: EmailLayout;
  selectedBlockId?: string;
  onSelectBlock: (blockId: string) => void;
  onDropNewBlock: (sectionId: string, columnId: string, type: BlockType) => void;
  onMoveBlock: (
    blockId: string,
    fromSectionId: string,
    fromColumnId: string,
    toSectionId: string,
    toColumnId: string,
  ) => void;
  onAddSection: (columns: number) => void;
  onRemoveBlock: (blockId: string) => void;
  onRemoveSection: (sectionId: string) => void;
};

const Canvas = ({
  layout,
  selectedBlockId,
  onSelectBlock,
  onDropNewBlock,
  onMoveBlock,
  onAddSection,
  onRemoveBlock,
  onRemoveSection,
}: CanvasProps) => {
  const dropHandlers = useMemo(
    () => ({
      handleDrop: (e: React.DragEvent, sectionId: string, columnId: string) => {
        e.preventDefault();
        const newType = e.dataTransfer.getData('application/x-email-block');
        const movePayload = e.dataTransfer.getData('application/x-move-block');
        if (movePayload) {
          const payload = JSON.parse(movePayload) as {
            blockId: string;
            fromSectionId: string;
            fromColumnId: string;
          };
          onMoveBlock(payload.blockId, payload.fromSectionId, payload.fromColumnId, sectionId, columnId);
          return;
        }
        if (newType) {
          onDropNewBlock(sectionId, columnId, newType as BlockType);
        }
      },
      handleDragOver: (e: React.DragEvent) => e.preventDefault(),
    }),
    [onDropNewBlock, onMoveBlock],
  );

  return (
    <div className="panel canvas">
      <div className="control-row">
        <button onClick={() => onAddSection(1)}>Add 1 column</button>
        <button onClick={() => onAddSection(2)}>Add 2 columns</button>
        <button onClick={() => onAddSection(3)}>Add 3 columns</button>
      </div>

      {layout.sections.length === 0 && <div className="drop-helper">Drag a block to get started</div>}

      {layout.sections.map((section) => (
        <div key={section.id} className="canvas-section">
          <div className="control-row" style={{ justifyContent: 'space-between' }}>
            <div>Section</div>
            <button className="secondary" onClick={() => onRemoveSection(section.id)}>
              Remove section
            </button>
          </div>
          <EmailSection>
            {section.columns.map((column) => (
              <EmailColumn key={column.id}>
                <div
                  className="column-wrapper"
                  onDragOver={dropHandlers.handleDragOver}
                  onDrop={(e) => dropHandlers.handleDrop(e, section.id, column.id)}
                >
                  {column.blocks.map((block) => (
                    <div
                      key={block.id}
                      className={`block-card ${selectedBlockId === block.id ? 'selected' : ''}`}
                      draggable
                      onClick={() => onSelectBlock(block.id)}
                      onDragStart={(e) =>
                        e.dataTransfer.setData(
                          'application/x-move-block',
                          JSON.stringify({ blockId: block.id, fromSectionId: section.id, fromColumnId: column.id }),
                        )
                      }
                    >
                      <BlockPreview block={block} />
                      <div className="control-row" style={{ marginTop: 8 }}>
                        <button className="secondary" onClick={() => onSelectBlock(block.id)}>
                          Edit
                        </button>
                        <button className="danger" onClick={() => onRemoveBlock(block.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  {column.blocks.length === 0 && <div className="drop-helper">Drop blocks here</div>}
                </div>
              </EmailColumn>
            ))}
          </EmailSection>
        </div>
      ))}
    </div>
  );
};

export default Canvas;
