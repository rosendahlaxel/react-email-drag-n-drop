import React, { useMemo, useState } from 'react';
import Canvas, { DragPayload } from './components/Canvas';
import PropertiesPanel from './components/PropertiesPanel';
import SidebarBlocks from './components/SidebarBlocks';
import { defaultTemplates } from './model/defaultTemplates';
import { createBlock, createSection, removeBlock } from './model/layoutUtils';
import { BlockType, EmailBlock, EmailLayout, SelectionPath } from './model/layoutTypes';
import { renderHtml } from './render/renderWithReactEmail';

const cloneLayout = (layout: EmailLayout) => JSON.parse(JSON.stringify(layout)) as EmailLayout;

const EmailEditor: React.FC = () => {
  const [layout, setLayout] = useState<EmailLayout>(() => cloneLayout(defaultTemplates['Simple Newsletter']));
  const [selected, setSelected] = useState<SelectionPath | null>(null);
  const [exportMessage, setExportMessage] = useState('');

  const selectedBlock: EmailBlock | null = useMemo(() => {
    if (!selected) return null;
    const section = layout.sections.find((s) => s.id === selected.sectionId);
    const column = section?.columns.find((c) => c.id === selected.columnId);
    return column?.blocks.find((b) => b.id === selected.blockId) ?? null;
  }, [layout.sections, selected]);

  const handleDrop = (payload: DragPayload, target: { sectionId?: string; columnId?: string; index?: number }) => {
    if (payload.kind === 'new-section') {
      setLayout((prev) => ({ ...prev, sections: [...prev.sections, createSection(payload.columns)] }));
      return;
    }

    if (!target.sectionId || !target.columnId) return;

    if (payload.kind === 'new-block') {
      const newBlock = createBlock(payload.blockType as BlockType);
      setLayout((prev) => ({
        ...prev,
        sections: prev.sections.map((section) => {
          if (section.id !== target.sectionId) return section;
          return {
            ...section,
            columns: section.columns.map((column) => {
              if (column.id !== target.columnId) return column;
              const nextBlocks = [...column.blocks];
              const insertIndex = target.index ?? nextBlocks.length;
              nextBlocks.splice(insertIndex, 0, newBlock);
              return { ...column, blocks: nextBlocks };
            }),
          };
        }),
      }));
      return;
    }

    if (payload.kind === 'move-block') {
      setLayout((prev) => {
        const source = payload.path;
        const targetIndex = target.index ?? 0;
        const next = cloneLayout(prev);
        const sourceSection = next.sections.find((s) => s.id === source.sectionId);
        const sourceColumn = sourceSection?.columns.find((c) => c.id === source.columnId);
        if (!sourceSection || !sourceColumn) return prev;
        const block = sourceColumn.blocks.find((b) => b.id === source.blockId);
        if (!block) return prev;
        sourceColumn.blocks = sourceColumn.blocks.filter((b) => b.id !== source.blockId);

        const destinationSection = next.sections.find((s) => s.id === target.sectionId);
        const destinationColumn = destinationSection?.columns.find((c) => c.id === target.columnId);
        if (!destinationSection || !destinationColumn) return prev;
        const insertIndex = Math.min(targetIndex, destinationColumn.blocks.length);
        destinationColumn.blocks.splice(insertIndex, 0, block);
        return next;
      });
    }
  };

  const handleChangeBlock = (updater: (block: EmailBlock) => EmailBlock) => {
    if (!selected) return;
    setLayout((prev) => ({
      ...prev,
      sections: prev.sections.map((section) => {
        if (section.id !== selected.sectionId) return section;
        return {
          ...section,
          columns: section.columns.map((column) => {
            if (column.id !== selected.columnId) return column;
            return {
              ...column,
              blocks: column.blocks.map((block) => (block.id === selected.blockId ? updater(block) : block)),
            };
          }),
        };
      }),
    }));
  };

  const handleRemoveBlock = () => {
    if (!selected) return;
    setLayout((prev) => removeBlock(prev, selected));
    setSelected(null);
  };

  const handleRemoveSection = (sectionId: string) => {
    setLayout((prev) => ({ ...prev, sections: prev.sections.filter((s) => s.id !== sectionId) }));
    if (selected?.sectionId === sectionId) setSelected(null);
  };

  const handleMoveSection = (sectionId: string, direction: 'up' | 'down') => {
    setLayout((prev) => {
      const index = prev.sections.findIndex((s) => s.id === sectionId);
      if (index === -1) return prev;
      const nextIndex = direction === 'up' ? index - 1 : index + 1;
      if (nextIndex < 0 || nextIndex >= prev.sections.length) return prev;
      const sections = [...prev.sections];
      const [section] = sections.splice(index, 1);
      sections.splice(nextIndex, 0, section);
      return { ...prev, sections };
    });
  };

  const handleTemplateLoad = (name: string) => {
    const template = defaultTemplates[name];
    if (template) {
      setLayout(cloneLayout(template));
      setSelected(null);
    }
  };

  const handleExport = () => {
    const html = renderHtml(layout);
    console.log('Exported email HTML', html);
    setExportMessage('Exported HTML string to console.log');
  };

  return (
    <div className="editor">
      <SidebarBlocks onLoadTemplate={handleTemplateLoad} templates={Object.keys(defaultTemplates)} />
      <div className="editor-main">
        <div className="toolbar">
          <div>
            <h2>Email Builder</h2>
            <p className="muted">Drag blocks from the left. Click any block to edit it.</p>
          </div>
          <div className="toolbar-actions">
            <button onClick={() => setLayout((prev) => ({ ...prev, sections: [...prev.sections, createSection(1)] }))}>
              + Add section
            </button>
            <button className="primary" onClick={handleExport}>Export Email HTML</button>
          </div>
        </div>
        {exportMessage && <div className="notice">{exportMessage}</div>}
        <Canvas
          layout={layout}
          selected={selected}
          onSelect={setSelected}
          onDrop={handleDrop}
          onRemoveSection={handleRemoveSection}
          onMoveSection={handleMoveSection}
        />
      </div>
      <PropertiesPanel
        selectedBlock={selectedBlock}
        onChangeBlock={handleChangeBlock}
        onRemoveBlock={handleRemoveBlock}
        meta={layout.meta}
        onMetaChange={(meta) => setLayout((prev) => ({ ...prev, meta }))}
      />
    </div>
  );
};

export default EmailEditor;
