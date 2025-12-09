import React, { useMemo, useState } from 'react';
import { DndContext, DragOverlay, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { arrayMove } from '@dnd-kit/sortable';
import BlockEditor from './components/BlockEditor';
import BlockRenderer from './components/BlockRenderer';
import Canvas from './components/Canvas';
import Sidebar from './components/Sidebar';
import { BLOCK_LIBRARY, createBlock, initialBlocks } from './utils/blocks';

export default function App() {
  const [blocks, setBlocks] = useState(initialBlocks);
  const [selectedId, setSelectedId] = useState(blocks[0]?.id ?? null);
  const [activeId, setActiveId] = useState(null);
  const [activeTemplate, setActiveTemplate] = useState(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  const selectedBlock = useMemo(() => blocks.find((block) => block.id === selectedId), [blocks, selectedId]);
  const activeBlock = activeId ? blocks.find((block) => block.id === activeId) : null;

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
    if (event.active.data.current?.from === 'palette') {
      setActiveTemplate(event.active.data.current.template.type);
    }
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);
    setActiveTemplate(null);
    if (!over) return;

    const from = active.data.current?.from;

    if (from === 'palette') {
      const type = active.data.current.template.type;
      const newBlock = createBlock(type);
      const overIndex = blocks.findIndex((block) => block.id === over.id);
      const insertIndex = over.id === 'canvas' || overIndex === -1 ? blocks.length : overIndex;
      setBlocks((prev) => {
        const copy = [...prev];
        copy.splice(insertIndex, 0, newBlock);
        return copy;
      });
      setSelectedId(newBlock.id);
      return;
    }

    const activeIndex = blocks.findIndex((block) => block.id === active.id);
    const overIndex = blocks.findIndex((block) => block.id === over.id);

    if (activeIndex !== -1 && overIndex !== -1 && activeIndex !== overIndex) {
      setBlocks((prev) => arrayMove(prev, activeIndex, overIndex));
    }
  };

  const updateBlock = (updated) => {
    setBlocks((prev) => prev.map((block) => (block.id === updated.id ? updated : block)));
  };

  const removeBlock = (id) => {
    setBlocks((prev) => prev.filter((block) => block.id !== id));
    if (selectedId === id) {
      setSelectedId(null);
    }
  };

  const handleDuplicate = () => {
    if (!selectedBlock) return;
    const newBlock = createBlock(selectedBlock.type);
    newBlock.props = { ...selectedBlock.props };
    const index = blocks.findIndex((block) => block.id === selectedBlock.id);
    const nextBlocks = [...blocks];
    nextBlocks.splice(index + 1, 0, newBlock);
    setBlocks(nextBlocks);
    setSelectedId(newBlock.id);
  };

  const exportJson = () => {
    const data = JSON.stringify(blocks, null, 2);
    navigator.clipboard.writeText(data).catch(() => {});
    alert('Layout copied to clipboard as JSON.');
  };

  const resetLayout = () => {
    const fresh = initialBlocks.map((block) => createBlock(block.type));
    setBlocks(fresh);
    setSelectedId(fresh[0]?.id ?? null);
  };

  return (
    <div className="app">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        modifiers={[restrictToVerticalAxis]}
      >
        <Sidebar />
        <Canvas blocks={blocks} selectedId={selectedId} onSelect={setSelectedId} onRemove={removeBlock} />
        <div className="inspector">
          <div className="inspector__header">
            <div>
              <p className="eyebrow muted">Inspector</p>
              <h2 className="title">Block settings</h2>
            </div>
            <div className="button-row">
              <button onClick={handleDuplicate} className="ghost" disabled={!selectedBlock}>
                Duplicate
              </button>
              <button onClick={exportJson} className="primary">
                Export
              </button>
            </div>
          </div>

          <div className="callout">
            Drop blocks anywhere on the canvas. Drag the handle to reorder. Selecting a block shows fine-grain controls
            here, similar to Unlayer.
          </div>

          <BlockEditor block={selectedBlock} onUpdate={updateBlock} />

          <div className="panel__section">
            <button onClick={resetLayout} className="ghost full">
              Reset to defaults
            </button>
            <p className="muted small">
              Export copies JSON to your clipboard so you can save or sync the design. Duplicate any block to clone
              styling and make rapid variations.
            </p>
          </div>
        </div>

        <DragOverlay dropAnimation={null}>
          {activeId && (
            <div className="overlay">
              {activeBlock ? (
                <BlockRenderer block={activeBlock} />
              ) : (
                <div className="overlay__new">
                  <span className="pill">+</span>
                  <div>
                    <div className="panel__title">{activeTemplate ? BLOCK_LIBRARY[activeTemplate].label : 'Block'}</div>
                    <p className="muted small">Drop to add</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
