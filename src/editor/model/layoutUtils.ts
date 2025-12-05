import {
  BlockType,
  ColumnModel,
  EmailBlock,
  EmailLayout,
  SectionModel,
  SelectionPath,
} from './layoutTypes';

const makeId = () => crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);

export const createBlock = (type: BlockType): EmailBlock => {
  switch (type) {
    case 'text':
      return {
        id: makeId(),
        type,
        data: {
          content: 'Edit this text',
          align: 'left',
          fontSize: 16,
          color: '#111827',
        },
        styles: { marginBottom: 12 },
      };
    case 'image':
      return {
        id: makeId(),
        type,
        data: {
          url: 'https://placehold.co/600x200',
          alt: 'Placeholder image',
          width: 600,
          align: 'center',
        },
        styles: { marginBottom: 12 },
      };
    case 'button':
      return {
        id: makeId(),
        type,
        data: {
          label: 'Click me',
          url: 'https://example.com',
          align: 'center',
          backgroundColor: '#111827',
          color: '#ffffff',
          paddingX: 20,
          paddingY: 12,
        },
        styles: { marginBottom: 12 },
      };
    case 'divider':
      return {
        id: makeId(),
        type,
        data: {
          thickness: 1,
          color: '#e5e7eb',
        },
        styles: { marginTop: 12, marginBottom: 12 },
      };
    case 'header':
      return {
        id: makeId(),
        type,
        data: {
          brand: 'Your Brand',
          logoUrl: 'https://placehold.co/120x40',
          navItems: ['Home', 'Blog', 'Contact'],
          align: 'center',
        },
        styles: { marginBottom: 12 },
      };
    case 'footer':
      return {
        id: makeId(),
        type,
        data: {
          text: 'You are receiving this email because you signed up for updates.',
          address: '123 Market Street, Suite 100, San Francisco, CA',
          unsubscribeUrl: 'https://example.com/unsubscribe',
        },
        styles: { marginTop: 16 },
      };
    default:
      throw new Error('Unsupported block type');
  }
};

export const createSection = (columnsCount: number): SectionModel => {
  const columns: ColumnModel[] = Array.from({ length: columnsCount }).map(() => ({
    id: makeId(),
    blocks: [],
  }));

  return {
    id: makeId(),
    columns,
    backgroundColor: '#ffffff',
    padding: 20,
  };
};

export const serializeLayout = (layout: EmailLayout) => JSON.stringify(layout, null, 2);
export const deserializeLayout = (input: string): EmailLayout => JSON.parse(input);

export const findBlockById = (layout: EmailLayout, path: SelectionPath): EmailBlock | undefined => {
  const section = layout.sections.find((s) => s.id === path.sectionId);
  const column = section?.columns.find((c) => c.id === path.columnId);
  return column?.blocks.find((b) => b.id === path.blockId);
};

export const removeBlock = (layout: EmailLayout, path: SelectionPath): EmailLayout => {
  return {
    ...layout,
    sections: layout.sections.map((section) => {
      if (section.id !== path.sectionId) return section;
      return {
        ...section,
        columns: section.columns.map((column) => {
          if (column.id !== path.columnId) return column;
          return {
            ...column,
            blocks: column.blocks.filter((block) => block.id !== path.blockId),
          };
        }),
      };
    }),
  };
};
