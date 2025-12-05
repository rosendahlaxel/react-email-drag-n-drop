import React from 'react';
import {
  Body,
  Button as EmailButton,
  Column as EmailColumn,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Preview,
  Section as EmailSection,
  Tailwind,
  Text,
} from '@react-email/components';
import { render } from '@react-email/render';
import {
  EmailBlock,
  EmailLayout,
  Section,
  Column,
  ButtonBlock,
  ImageBlock,
  TextBlock,
  DividerBlock,
  HeaderBlock,
  FooterBlock,
} from '../model/layoutTypes';

const renderHeader = (block: HeaderBlock) => (
  <EmailSection key={block.id} style={{ padding: '16px 0' }}>
    <EmailColumn>
      {block.logoUrl ? (
        <Img src={block.logoUrl} alt={block.brandName ?? 'Logo'} width="120" />
      ) : (
        <Text style={{ fontSize: 20, fontWeight: 700 }}>{block.brandName ?? 'Brand'}</Text>
      )}
    </EmailColumn>
    {block.navLinks?.length ? (
      <EmailColumn align="right">
        <Text style={{ fontSize: 14 }}>
          {block.navLinks
            .map((link) => `<a href="${link.href}" style="margin-left: 8px; color: #2563eb">${link.label}</a>`)
            .join(' ')}
        </Text>
      </EmailColumn>
    ) : null}
  </EmailSection>
);

const renderFooter = (block: FooterBlock) => (
  <EmailSection key={block.id} style={{ padding: '16px 0', color: '#6b7280' }}>
    {block.address ? <Text style={{ fontSize: 12 }}>{block.address}</Text> : null}
    {block.socialLinks?.length ? (
      <Text style={{ fontSize: 12 }}>
        {block.socialLinks
          .map(
            (link) =>
              `<a href="${link.href}" style="margin-right: 8px; color: #2563eb; text-decoration: underline">${link.label}</a>`
          )
          .join(' ')}
      </Text>
    ) : null}
    {block.unsubscribeText ? (
      <Text style={{ fontSize: 12 }}>
        <a href="#" style={{ color: '#6b7280', textDecoration: 'underline' }}>
          {block.unsubscribeText}
        </a>
      </Text>
    ) : null}
  </EmailSection>
);

const renderBlock = (block: EmailBlock) => {
  const commonStyle: React.CSSProperties = {
    padding: block.padding ?? 0,
    textAlign: block.align,
  };

  switch (block.type) {
    case 'text': {
      const textBlock = block as TextBlock;
      return (
        <Text key={block.id} style={{ ...commonStyle, fontSize: textBlock.fontSize ?? 16, color: textBlock.color }}>
          {textBlock.content}
        </Text>
      );
    }
    case 'image': {
      const imageBlock = block as ImageBlock;
      return (
        <Img
          key={block.id}
          src={imageBlock.url}
          alt={imageBlock.alt ?? 'Image'}
          width={imageBlock.width}
          style={{ ...commonStyle, display: 'block', margin: '0 auto' }}
        />
      );
    }
    case 'button': {
      const buttonBlock = block as ButtonBlock;
      return (
        <EmailButton
          key={block.id}
          href={buttonBlock.href}
          style={{
            ...commonStyle,
            backgroundColor: buttonBlock.backgroundColor ?? '#111827',
            color: buttonBlock.color ?? '#ffffff',
            padding: `${buttonBlock.padding ?? 12}px 18px`,
            borderRadius: buttonBlock.borderRadius ?? 4,
            textDecoration: 'none',
            display: 'inline-block',
          }}
        >
          {buttonBlock.label}
        </EmailButton>
      );
    }
    case 'divider': {
      const divider = block as DividerBlock;
      return <Hr key={block.id} style={{ ...commonStyle, height: divider.height ?? 1, color: divider.color ?? '#e5e7eb' }} />;
    }
    case 'header':
      return renderHeader(block as HeaderBlock);
    case 'footer':
      return renderFooter(block as FooterBlock);
    default:
      return null;
  }
};

const renderColumn = (column: Column) => (
  <EmailColumn key={column.id} width={column.width}>
    {column.blocks.map((block) => renderBlock(block))}
  </EmailColumn>
);

const renderSection = (section: Section) => (
  <EmailSection
    key={section.id}
    style={{ padding: `${section.padding ?? 18}px 0`, backgroundColor: section.backgroundColor ?? 'transparent' }}
  >
    {section.columns.map((column) => renderColumn(column))}
  </EmailSection>
);

export const renderLayoutAsReactTree = (layout: EmailLayout) => (
  <Tailwind>
    <Html>
      <Head />
      {layout.previewText ? <Preview>{layout.previewText}</Preview> : null}
      <Body style={{ margin: 0, padding: 0 }}>
        <Container style={{ padding: '24px', backgroundColor: '#f3f4f6' }}>
          {layout.sections.map((section) => renderSection(section))}
        </Container>
      </Body>
    </Html>
  </Tailwind>
);

export const renderLayoutToHtml = (layout: EmailLayout) => render(renderLayoutAsReactTree(layout));
