import { EmailLayout } from './layoutTypes';

const baseId = () => crypto.randomUUID();

export const simpleNewsletter: EmailLayout = {
  id: baseId(),
  previewText: 'Stay updated with our latest news',
  sections: [
    {
      id: baseId(),
      columns: [
        {
          id: baseId(),
          blocks: [
            {
              id: baseId(),
              type: 'header',
              brandName: 'Acme Inc.',
              logoUrl: 'https://placehold.co/120x40?text=Logo',
              navLinks: [
                { label: 'Shop', href: 'https://example.com/shop' },
                { label: 'Blog', href: 'https://example.com/blog' },
              ],
            },
            {
              id: baseId(),
              type: 'text',
              content: 'Hello there! We have rounded up this week\'s highlights for you.',
              fontSize: 16,
              padding: 12,
            },
            {
              id: baseId(),
              type: 'button',
              label: 'Explore Now',
              href: 'https://example.com',
              backgroundColor: '#2563eb',
              color: '#ffffff',
              padding: 12,
              align: 'center',
            },
            {
              id: baseId(),
              type: 'footer',
              address: '123 Market St, San Francisco, CA',
              unsubscribeText: 'Unsubscribe',
              socialLinks: [
                { label: 'Twitter', href: 'https://twitter.com' },
                { label: 'LinkedIn', href: 'https://linkedin.com' },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export const twoColumnPromo: EmailLayout = {
  id: baseId(),
  previewText: 'This week\'s promotions',
  sections: [
    {
      id: baseId(),
      columns: [
        {
          id: baseId(),
          blocks: [
            {
              id: baseId(),
              type: 'header',
              brandName: 'Acme Inc.',
              logoUrl: 'https://placehold.co/120x40?text=Logo',
            },
          ],
        },
      ],
    },
    {
      id: baseId(),
      columns: [
        {
          id: baseId(),
          blocks: [
            {
              id: baseId(),
              type: 'text',
              content: 'Left column promo content goes here with a concise blurb.',
              padding: 12,
            },
            {
              id: baseId(),
              type: 'button',
              label: 'View Left',
              href: 'https://example.com/left',
              backgroundColor: '#16a34a',
              color: '#ffffff',
              padding: 10,
              align: 'center',
            },
          ],
        },
        {
          id: baseId(),
          blocks: [
            {
              id: baseId(),
              type: 'text',
              content: 'Right column promo content keeps things balanced.',
              padding: 12,
            },
            {
              id: baseId(),
              type: 'button',
              label: 'View Right',
              href: 'https://example.com/right',
              backgroundColor: '#f97316',
              color: '#ffffff',
              padding: 10,
              align: 'center',
            },
          ],
        },
      ],
    },
    {
      id: baseId(),
      columns: [
        {
          id: baseId(),
          blocks: [
            {
              id: baseId(),
              type: 'footer',
              address: '123 Market St, San Francisco, CA',
              unsubscribeText: 'Unsubscribe',
            },
          ],
        },
      ],
    },
  ],
};

export const templates = [
  { id: 'simple', name: 'Simple Newsletter', layout: simpleNewsletter },
  { id: 'promo', name: 'Two-column Promo', layout: twoColumnPromo },
];
