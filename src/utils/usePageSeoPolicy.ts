import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluginData} from '@docusaurus/useGlobalData';
import {useLocation} from '@docusaurus/router';
import {getPageSeoPolicy, type LocaleManifest} from './seoPolicy.mjs';

export function usePageSeoPolicy() {
  const {siteConfig} = useDocusaurusContext();
  const {pathname} = useLocation();
  const manifest = usePluginData('linguax-seo') as unknown as LocaleManifest;
  return getPageSeoPolicy(manifest, pathname, siteConfig.url);
}
