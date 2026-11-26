// 在这里填写个人信息，空链接不会展示。
export const site = {
  name: 'takemetothehighest', firstName: 'takemetothe', lastName: 'highest',
  handle: 'takemetothehighest', brand: 'takemetothehighest', email: 'suxun89@gmail.com', resumeUrl: '',
  qq: '3573760561',
  location: '待填写', timeZone: 'Asia/Taipei', timeZoneLabel: 'UTC+8',
  url: process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000'),
  tagline: '在这里，记录我的探索、作品与思考。',
  roles: ['个人介绍 · 待填写', '研究与工作 · 待填写', '项目与作品 · 待填写'],
};
export type SocialKey = 'github' | 'linkedin' | 'instagram' | 'source';
export const socials: Record<SocialKey, { label: string; href: string }> = {
  github: { label: 'GitHub', href: 'https://github.com/hayayha1' },
  linkedin: { label: 'LinkedIn', href: '' },
  instagram: { label: 'Instagram', href: '' },
  source: { label: '模板源码', href: 'https://github.com/aitezazdev/Portfolio' },
};
export const socialList = Object.values(socials).filter((social) => social.href);
export const navLinks = [
  { name: '首页', href: '/#top', menuOnly: true },
  { name: '关于我', href: '/#about' },
  { name: '关注方向', href: '/#services' },
  { name: '作品', href: '/#projects' },
  { name: '联系', href: '/#contact' },
] as const;
