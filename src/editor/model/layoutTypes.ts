export type BlockType =
  | 'text'
  | 'image'
  | 'button'
  | 'divider'
  | 'header'
  | 'footer';

export type TextAlign = 'left' | 'center' | 'right';

export interface SpacingStyle {
  padding?: number;
  marginTop?: number;
  marginBottom?: number;
}

interface BaseBlock<TType extends BlockType, TData> {
  id: string;
  type: TType;
  data: TData;
  styles?: SpacingStyle;
}

export interface TextBlock extends BaseBlock<'text', {
  content: string;
  align: TextAlign;
  fontSize: number;
  color: string;
}> {}

export interface ImageBlock extends BaseBlock<'image', {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  align: TextAlign;
}> {}

export interface ButtonBlock extends BaseBlock<'button', {
  label: string;
  url: string;
  align: TextAlign;
  backgroundColor: string;
  color: string;
  paddingX: number;
  paddingY: number;
}> {}

export interface DividerBlock extends BaseBlock<'divider', {
  thickness: number;
  color: string;
}> {}

export interface HeaderBlock extends BaseBlock<'header', {
  brand: string;
  logoUrl?: string;
  navItems: string[];
  align: TextAlign;
}> {}

export interface FooterBlock extends BaseBlock<'footer', {
  text: string;
  address: string;
  unsubscribeUrl: string;
}> {}

export type EmailBlock =
  | TextBlock
  | ImageBlock
  | ButtonBlock
  | DividerBlock
  | HeaderBlock
  | FooterBlock;

export interface ColumnModel {
  id: string;
  blocks: EmailBlock[];
  width?: number;
}

export interface SectionModel {
  id: string;
  columns: ColumnModel[];
  backgroundColor?: string;
  padding?: number;
}

export interface EmailLayoutMeta {
  previewText?: string;
  title?: string;
  backgroundColor?: string;
}

export interface EmailLayout {
  sections: SectionModel[];
  meta: EmailLayoutMeta;
}

export interface SelectionPath {
  sectionId: string;
  columnId: string;
  blockId: string;
}
