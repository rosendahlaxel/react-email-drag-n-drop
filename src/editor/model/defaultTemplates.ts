import { EmailLayout } from './layoutTypes';
import { createBlock, createSection } from './layoutUtils';

const buildSimpleNewsletter = (): EmailLayout => {
  const headerSection = createSection(1);
  headerSection.columns[0].blocks = [createBlock('header'), createBlock('text')];

  const heroSection = createSection(1);
  heroSection.columns[0].blocks = [createBlock('image'), createBlock('text'), createBlock('button')];

  const footerSection = createSection(1);
  footerSection.columns[0].blocks = [createBlock('divider'), createBlock('footer')];

  return {
    meta: {
      previewText: 'A quick update from your brand',
      backgroundColor: '#f4f5fb',
      title: 'Simple Newsletter',
    },
    sections: [headerSection, heroSection, footerSection],
  };
};

const buildPromo = (): EmailLayout => {
  const headerSection = createSection(1);
  headerSection.columns[0].blocks = [createBlock('header')];

  const promoSection = createSection(2);
  promoSection.columns[0].blocks = [createBlock('text'), createBlock('button')];
  promoSection.columns[1].blocks = [createBlock('image'), createBlock('text')];

  const footerSection = createSection(1);
  footerSection.columns[0].blocks = [createBlock('divider'), createBlock('footer')];

  return {
    meta: {
      previewText: 'Two column promo newsletter',
      backgroundColor: '#f4f5fb',
      title: 'Two-column Promo',
    },
    sections: [headerSection, promoSection, footerSection],
  };
};

export const defaultTemplates: Record<string, EmailLayout> = {
  'Simple Newsletter': buildSimpleNewsletter(),
  'Two-column Promo': buildPromo(),
};
