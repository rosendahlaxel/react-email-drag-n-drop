import { nanoid } from 'nanoid';

export const BLOCK_LIBRARY = {
  heading: {
    label: 'Heading',
    description: 'Bold headline text',
    props: {
      text: 'Welcome to the new editor',
      align: 'left',
      size: 28,
    },
  },
  text: {
    label: 'Paragraph',
    description: 'Body copy to explain details',
    props: {
      text: 'Click any block to start editing content, alignment, and links.',
      align: 'left',
      size: 16,
    },
  },
  button: {
    label: 'Button',
    description: 'Call to action with a link',
    props: {
      text: 'Get started',
      url: '#',
      align: 'center',
      background: '#2563eb',
      color: '#ffffff',
      radius: 8,
      paddingY: 12,
      paddingX: 20,
    },
  },
  image: {
    label: 'Image',
    description: 'Link out to a hosted asset',
    props: {
      url: 'https://images.unsplash.com/photo-1518972559570-7cc1309f3229?auto=format&fit=crop&w=1200&q=60',
      alt: 'Banner image',
      width: '100%',
      radius: 12,
    },
  },
  divider: {
    label: 'Divider',
    description: 'Separate sections with a line',
    props: {
      color: '#e5e7eb',
      thickness: 1,
      margin: 16,
    },
  },
  spacer: {
    label: 'Spacer',
    description: 'Add vertical breathing room',
    props: {
      height: 24,
    },
  },
};

export const initialBlocks = [createBlock('heading'), createBlock('text'), createBlock('button')];

export function createBlock(type) {
  const template = BLOCK_LIBRARY[type];
  if (!template) throw new Error(`Unknown block type: ${type}`);
  return {
    id: nanoid(),
    type,
    props: JSON.parse(JSON.stringify(template.props)),
  };
}
