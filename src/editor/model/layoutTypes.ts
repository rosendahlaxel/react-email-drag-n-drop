export type BlockType =
  | 'text'
  | 'image'
  | 'button'
  | 'divider'
  | 'header'
  | 'footer';

export interface BaseBlock {
  id: string;
  type: BlockType;
  padding?: number;
  align?: 'left' | 'center' | 'right';
}

export interface TextBlock extends BaseBlock {
  type: 'text';
  content: string;
  fontSize?: number;
  color?: string;
}

export interface ImageBlock extends BaseBlock {
  type: 'image';
  url: string;
  alt?: string;
  width?: number;
}

export interface ButtonBlock extends BaseBlock {
  type: 'button';
  label: string;
  href: string;
  backgroundColor?: string;
  color?: string;
  borderRadius?: number;
}

export interface DividerBlock extends BaseBlock {
  type: 'divider';
  height?: number;
  color?: string;
}

export interface HeaderBlock extends BaseBlock {
  type: 'header';
  logoUrl?: string;
  brandName?: string;
  navLinks?: { label: string; href: string }[];
}

export interface FooterBlock extends BaseBlock {
  type: 'footer';
  address?: string;
  unsubscribeText?: string;
  socialLinks?: { label: string; href: string }[];
}

export type EmailBlock =
  | TextBlock
  | ImageBlock
  | ButtonBlock
  | DividerBlock
  | HeaderBlock
  | FooterBlock;

export interface Column {
  id: string;
  blocks: EmailBlock[];
  width?: string;
}

export interface Section {
  id: string;
  columns: Column[];
  padding?: number;
  backgroundColor?: string;
}

export interface EmailLayout {
  id: string;
  previewText?: string;
  sections: Section[];
}

export const serializeLayout = (layout: EmailLayout) => JSON.stringify(layout);
export const deserializeLayout = (serialized: string): EmailLayout =>
  JSON.parse(serialized);
