// JSON is embedded in an HTML script raw-text element, not an HTML text node.
export function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function buildPageSchema({facts, url, home, language, name, description, homeName}) {
  const organizationId = `${facts.urls.home}#organization`;
  const websiteId = `${facts.urls.home}#website`;
  const breadcrumbId = `${url}#breadcrumb`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': organizationId,
        name: facts.publisher.name, url: facts.publisher.url,
        logo: facts.publisher.logo, email: facts.publisher.email,
        sameAs: facts.publisher.sameAs,
      },
      {
        '@type': 'WebSite', '@id': websiteId,
        name: facts.product.name, url: facts.urls.home,
        publisher: {'@id': organizationId},
        inLanguage: Object.values(facts.locales).map(locale => locale.language),
      },
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description,
        inLanguage: language, isPartOf: {'@id': websiteId},
        publisher: {'@id': organizationId}, breadcrumb: {'@id': breadcrumbId},
      },
      {
        '@type': 'BreadcrumbList', '@id': breadcrumbId,
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: homeName, item: home},
          {'@type': 'ListItem', position: 2, name, item: url},
        ],
      },
    ],
  };
}
