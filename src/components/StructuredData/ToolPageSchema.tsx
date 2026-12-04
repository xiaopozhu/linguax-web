import React from 'react';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {translate} from '@docusaurus/Translate';
import facts from '@site/data/public-product-facts.json';
import {buildPageSchema, serializeJsonLd} from '@site/src/utils/pageSchema.mjs';

export default function ToolPageSchema({pagePath, name, description}: {
  pagePath: string;
  name: string;
  description: string;
}): React.ReactElement {
  const {siteConfig, i18n} = useDocusaurusContext();
  const url = new URL(useBaseUrl(pagePath), siteConfig.url).href;
  const home = useBaseUrl('/', {absolute: true});
  const locale = i18n.currentLocale as keyof typeof facts.locales;
  const schema = buildPageSchema({
    facts, url, home, name, description,
    language: facts.locales[locale]?.language ?? i18n.currentLocale,
    homeName: translate({id: 'theme.docs.breadcrumbs.home', message: 'Home page'}),
  });
  return (
    <Head>
      <script id="linguax-tool-page-graph" type="application/ld+json">
        {serializeJsonLd(schema)}
      </script>
    </Head>
  );
}
