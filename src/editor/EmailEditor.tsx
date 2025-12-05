import { useMemo, useState } from 'react';
import SidebarBlocks from './components/SidebarBlocks';
import Canvas from './components/Canvas';
import PropertiesPanel from './components/PropertiesPanel';
import { templates } from './model/defaultTemplates';
import { BlockType, EmailBlock, EmailLayout, Section, EmailBlock as Block } from './model/layoutTypes';
import { renderLayoutToHtml } from './render/renderWithReactEmail';

const cloneLayout = (layout: EmailLayout): EmailLayout => JSON.parse(JSON.stringify(layout));

const createBlockByType = (type: BlockType): EmailBlock => {
  const id = crypto.randomUUID();
  switch (type) {
    case 'text':
      return { id, type, content: 'Edit me', fontSize: 16, padding: 8 };
    case 'image':
      return { id, type, url: 'https://placehold.co/600x200', alt: 'Image', padding: 8 };
    case 'button':
      return {
        id,
        type,
        label: 'Click me',
        href: 'https://example.com',
        backgroundColor: '#2563eb',
        color: '#ffffff',
        padding: 10,
        align: 'center',
      };
    case 'divider':
      return { id, type, height: 1, color: '#e5e7eb', padding: 8 };
    case 'header':
      return {
        id,
        type,
        brandName: 'Brand name',
        logoUrl: 'https://placehold.co/120x40?text=Logo',
        navLinks: [
          { label: 'Link 1', href: '#' },
          { label: 'Link 2', href: '#' },
        ],
      };
    case 'footer':
      return {
        id,
        type,
        address: '123 Main St, City',
        unsubscribeText: 'Unsubscribe',
        socialLinks: [
          { label: 'Twitter', href: 'https://twitter.com' },
          { label: 'LinkedIn', href: 'https://linkedin.com' },
        ],
      };
    default:
      return { id, type: 'text', content: 'Placeholder' } as EmailBlock;
  }
};

const EmailEditor = () => {
  const [layout, setLayout] = useState<EmailLayout>(() => cloneLayout(templates[0].layout));
  const [selectedBlockId, setSelectedBlockId] = useState<string | undefined>();

  const selectedBlock = useMemo(() => {
    for (const section of layout.sections) {
      for (const column of section.columns) {
        const found = column.blocks.find((b) => b.id === selectedBlockId);
        if (found) return found;
      }
    }
    return undefined;
  }, [layout, selectedBlockId]);

  const updateLayout = (updater: (current: EmailLayout) => EmailLayout) => {
    setLayout((current) => updater(cloneLayout(current)));
  };

  const addSection = (columns: number) => {
    const newSection: Section = {
      id: crypto.randomUUID(),
      padding: 18,
      columns: Array.from({ length: columns }, () => ({ id: crypto.randomUUID(), blocks: [] })),
    };
    updateLayout((current) => ({ ...current, sections: [...current.sections, newSection] }));
  };

  const handleDropNewBlock = (sectionId: string, columnId: string, type: BlockType) => {
    const newBlock = createBlockByType(type);
    updateLayout((current) => {
      current.sections = current.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              columns: section.columns.map((column) =>
                column.id === columnId ? { ...column, blocks: [...column.blocks, newBlock] } : column,
              ),
            }
          : section,
      );
      return current;
    });
    setSelectedBlockId(newBlock.id);
  };

  const handleMoveBlock = (
    blockId: string,
    fromSectionId: string,
    fromColumnId: string,
    toSectionId: string,
    toColumnId: string,
  ) => {
    updateLayout((current) => {
      let moving: Block | undefined;
      current.sections = current.sections.map((section) => {
        if (section.id !== fromSectionId) return section;
        return {
          ...section,
          columns: section.columns.map((column) => {
            if (column.id !== fromColumnId) return column;
            const filtered = column.blocks.filter((b) => {
              if (b.id === blockId) {
                moving = b;
                return false;
              }
              return true;
            });
            return { ...column, blocks: filtered };
          }),
        };
      });

      if (!moving) return current;

      current.sections = current.sections.map((section) => {
        if (section.id !== toSectionId) return section;
        return {
          ...section,
          columns: section.columns.map((column) =>
            column.id === toColumnId ? { ...column, blocks: [...column.blocks, moving!] } : column,
          ),
        };
      });
      return current;
    });
  };

  const handleRemoveBlock = (blockId: string) => {
    updateLayout((current) => {
      current.sections = current.sections.map((section) => ({
        ...section,
        columns: section.columns.map((column) => ({
          ...column,
          blocks: column.blocks.filter((b) => b.id !== blockId),
        })),
      }));
      return current;
    });
    if (selectedBlockId === blockId) setSelectedBlockId(undefined);
  };

  const handleRemoveSection = (sectionId: string) => {
    updateLayout((current) => ({ ...current, sections: current.sections.filter((s) => s.id !== sectionId) }));
    setSelectedBlockId(undefined);
  };

  const updateBlock = (blockId: string, updated: Partial<EmailBlock>) => {
    updateLayout((current) => {
      current.sections = current.sections.map((section) => ({
        ...section,
        columns: section.columns.map((column) => ({
          ...column,
          blocks: column.blocks.map((block) => (block.id === blockId ? { ...block, ...updated } : block)),
        })),
      }));
      return current;
    });
  };

  const loadTemplate = (layoutToLoad: EmailLayout) => {
    setLayout(cloneLayout(layoutToLoad));
    setSelectedBlockId(undefined);
  };

  const exportHtml = () => {
    const html = renderLayoutToHtml(layout);
    // eslint-disable-next-line no-console
    console.log('Rendered HTML:\n', html);
    alert('Email HTML exported to console');
  };

  return (
    <div className="editor-layout">
      <SidebarBlocks onDragStart={() => {}} onTemplateSelect={loadTemplate} />
      <Canvas
        layout={layout}
        selectedBlockId={selectedBlockId}
        onSelectBlock={setSelectedBlockId}
        onAddSection={addSection}
        onDropNewBlock={handleDropNewBlock}
        onMoveBlock={handleMoveBlock}
        onRemoveBlock={handleRemoveBlock}
        onRemoveSection={handleRemoveSection}
      />
      <PropertiesPanel block={selectedBlock} onChange={(values) => selectedBlockId && updateBlock(selectedBlockId, values)} />
      <div style={{ position: 'fixed', bottom: 16, right: 16, display: 'flex', gap: 10 }}>
        <button onClick={exportHtml}>Export Email HTML</button>
      </div>
    </div>
  );
};

export default EmailEditor;
