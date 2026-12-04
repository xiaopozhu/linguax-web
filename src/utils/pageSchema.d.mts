import type facts from '../../data/public-product-facts.json';
export function serializeJsonLd(value: unknown): string;
export function buildPageSchema(options: {
  facts: typeof facts;
  url: string;
  home: string;
  language: string;
  name: string;
  description: string;
  homeName: string;
}): Record<string, unknown>;
