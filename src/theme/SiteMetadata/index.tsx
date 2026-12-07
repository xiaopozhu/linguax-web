// Adapted from Docusaurus theme-classic SiteMetadata (MIT).
import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {PageMetadata, useThemeConfig} from '@docusaurus/theme-common';
import {DEFAULT_SEARCH_TAG, keyboardFocusedClassName} from '@docusaurus/theme-common/internal';
import SearchMetadata from '@theme/SearchMetadata';
import {usePageSeoPolicy} from '@site/src/utils/usePageSeoPolicy';

export default function SiteMetadata(): ReactNode {
  const {i18n} = useDocusaurusContext();
  const {metadata, image} = useThemeConfig();
  const policy = usePageSeoPolicy();
  const ogLocale = (language: string) => language.replace('-', '_');

  return (
    <>
      <Head>
        <meta name="twitter:card" content="summary_large_image" />
        <body className={keyboardFocusedClassName} />
        <html lang={policy.contentLanguage} />
        <link rel="canonical" href={policy.canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={policy.canonicalUrl} />
        <meta property="og:locale" content={ogLocale(policy.contentLanguage)} />
        {policy.alternates.map(({language, url}) => (
          <link key={language} rel="alternate" hrefLang={language} href={url} />
        ))}
        {policy.alternates
          .filter(({language}) => language !== 'x-default' && language !== policy.contentLanguage)
          .map(({language}) => (
            <meta key={language} property="og:locale:alternate" content={ogLocale(language)} />
          ))}
      </Head>
      {image && <PageMetadata image={image} />}
      <SearchMetadata tag={DEFAULT_SEARCH_TAG} locale={i18n.currentLocale} />
      <Head>
        {metadata.map((metadatum, index) => <meta key={index} {...metadatum} />)}
      </Head>
    </>
  );
}
