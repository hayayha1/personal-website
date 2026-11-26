import type { Metadata } from 'next';
import { site } from './site';
export const siteMetadata: Metadata = {
  title: { default: site.name + ' | 个人网站', template: '%s | ' + site.name },
  description: site.tagline, authors: [{ name: site.name }], creator: site.name,
  metadataBase: new URL(site.url), alternates: { canonical: './' },
  openGraph: { title: site.name + ' | 个人网站', description: site.tagline, url: site.url, siteName: site.brand, locale: 'zh_CN', type: 'website' },
  robots: { index: !site.url.startsWith('http://localhost'), follow: !site.url.startsWith('http://localhost') },
};
