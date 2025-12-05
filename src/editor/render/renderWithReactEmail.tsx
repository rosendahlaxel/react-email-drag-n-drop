import React from 'react';
import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Preview,
  Row,
  Section,
  Text,
} from '@react-email/components';
import { render } from '@react-email/render';
import { EmailBlock, EmailLayout, SectionModel } from '../model/layoutTypes';

const getBlockStyles = (styles?: EmailBlock['styles']) => ({
  marginBottom: styles?.marginBottom,
  marginTop: styles?.marginTop,
  padding: styles?.padding,
});

const renderHeaderBlock = (block: EmailBlock) => {
  if (block.type !== 'header') return null;
  const { brand, logoUrl, navItems, align } = block.data;
  return (
    <Section style={{ textAlign: align }}>
      <Row>
        <Column>
          {logoUrl && <Img alt={brand} src={logoUrl} width={120} height={40} />}
          <Text style={{ fontSize: 18, fontWeight: 600 }}>{brand}</Text>
        </Column>
      </Row>
      {navItems.length > 0 && (
        <Row>
          <Column>
            <Text style={{ color: '#6b7280', fontSize: 14 }}>
              {navItems.join('   ·   ')}
            </Text>
          </Column>
        </Row>
      )}
    </Section>
  );
};

const renderFooterBlock = (block: EmailBlock) => {
  if (block.type !== 'footer') return null;
  const { address, text, unsubscribeUrl } = block.data;
  return (
    <Section>
      <Text style={{ fontSize: 13, color: '#6b7280' }}>{text}</Text>
      <Text style={{ fontSize: 13, color: '#6b7280' }}>{address}</Text>
      <Text style={{ fontSize: 13, color: '#6b7280' }}>
        <a href={unsubscribeUrl}>Unsubscribe</a>
      </Text>
    </Section>
  );
};

export const renderBlockNode = (block: EmailBlock) => {
  const baseStyle = getBlockStyles(block.styles);

  switch (block.type) {
    case 'text':
      return (
        <Section style={baseStyle}>
          <Text style={{ fontSize: block.data.fontSize, color: block.data.color, textAlign: block.data.align }}>
            {block.data.content}
          </Text>
        </Section>
      );
    case 'image':
      return (
        <Section style={baseStyle}>
          <Img
            alt={block.data.alt}
            src={block.data.url}
            width={block.data.width}
            height={block.data.height}
            style={{ display: 'block', margin: '0 auto' }}
          />
        </Section>
      );
    case 'button':
      return (
        <Section style={{ ...baseStyle, textAlign: block.data.align }}>
          <Button
            href={block.data.url}
            style={{
              backgroundColor: block.data.backgroundColor,
              color: block.data.color,
              padding: `${block.data.paddingY}px ${block.data.paddingX}px`,
              borderRadius: 4,
              textDecoration: 'none',
            }}
          >
            {block.data.label}
          </Button>
        </Section>
      );
    case 'divider':
      return (
        <Section style={baseStyle}>
          <Hr style={{ borderColor: block.data.color, borderWidth: block.data.thickness }} />
        </Section>
      );
    case 'header':
      return <Section style={baseStyle}>{renderHeaderBlock(block)}</Section>;
    case 'footer':
      return <Section style={baseStyle}>{renderFooterBlock(block)}</Section>;
    default:
      return null;
  }
};

const renderSection = (section: SectionModel) => {
  const columnCount = section.columns.length;
  const widthPercent = `${100 / columnCount}%`;
  return (
    <Section
      key={section.id}
      style={{
        backgroundColor: section.backgroundColor ?? '#ffffff',
        padding: section.padding ?? 20,
      }}
    >
      <Row>
        {section.columns.map((column) => (
          <Column key={column.id} width={widthPercent}>
            {column.blocks.map((block) => (
              <React.Fragment key={block.id}>{renderBlockNode(block)}</React.Fragment>
            ))}
          </Column>
        ))}
      </Row>
    </Section>
  );
};

export const EmailDocument = ({ layout }: { layout: EmailLayout }) => (
  <Html>
    <Head />
    <Preview>{layout.meta.previewText ?? 'Email preview'}</Preview>
    <Body style={{ backgroundColor: layout.meta.backgroundColor ?? '#f4f5fb', fontFamily: 'Arial, sans-serif' }}>
      <Container style={{ margin: '0 auto', padding: '24px 0' }}>
        {layout.sections.map((section) => renderSection(section))}
      </Container>
    </Body>
  </Html>
);

export const renderHtml = (layout: EmailLayout) => render(<EmailDocument layout={layout} />);
