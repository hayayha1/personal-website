'use client';

import { useEffect, useRef, useState } from 'react';
import { FaGithub, FaQq } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import { ArrowUpRight, Copy } from 'lucide-react';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import { gsap, useGSAP } from '@/lib/gsap';
import { EASE } from '@/lib/motion';
import { site, socials } from '@/lib/site';
import { useReducedMotion } from '@/lib/useReducedMotion';

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [copyStatus, setCopyStatus] = useState<'copied' | 'error' | null>(null);
  useEffect(() => {
    if (!copyStatus) return;
    const timer = setTimeout(() => setCopyStatus(null), 3000);
    return () => clearTimeout(timer);
  }, [copyStatus]);
  const contacts = [
    {
      name: 'GitHub',
      detail: socials.github.href,
      description: '看看我的项目与代码',
      href: socials.github.href,
      label: '访问我的 GitHub 主页',
      Icon: FaGithub,
      iconClass: 'bg-cream text-ink group-hover:bg-white',
    },
    {
      name: 'Gmail',
      detail: site.email,
      description: '聊聊想法，保持联系',
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(site.email),
      label: '通过 Gmail 给我发邮件',
      Icon: SiGmail,
      iconClass: 'bg-accent text-ink group-hover:bg-accent-light',
    },
    {
      name: 'QQ',
      detail: site.qq,
      description: '点击复制 QQ 号',
      href: undefined,
      label: '复制我的 QQ 号 ' + site.qq,
      Icon: FaQq,
      iconClass: 'bg-[#a9c9d0] text-ink group-hover:bg-[#c0dce1]',
    },
  ];

  useGSAP(
    () => {
      if (reduced) return;
      gsap.fromTo(
        '.contact-link',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: EASE.outCubic,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true },
        },
      );
    },
    { scope: sectionRef, dependencies: [reduced] },
  );

  return (
    <section ref={sectionRef} id="contact" className="bg-ink text-light pt-12 pb-16 md:pt-14 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="rounded-3xl bg-surface border border-elevated-dark px-6 py-10 sm:p-12 md:p-16 lg:p-20">
          <AnimatedHeading
            words={[{ t: '保持' }, { t: '联系', serif: true }]}
            className="text-[clamp(2.5rem,7vw,6.5rem)] mb-5 text-light"
          />
          <p className="text-base sm:text-lg leading-relaxed text-gray-soft">
            在 GitHub 看看我在做什么，也欢迎通过邮件或 QQ 交流。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 mt-10 sm:mt-14 md:mt-16">
            {contacts.map(({ name, detail, description, href, label, Icon, iconClass }, index) => {
              const Tag = name === 'QQ' ? 'button' : 'a';
              return (
              <Tag
                key={name}
                href={href}
                type={name === 'QQ' ? 'button' : undefined}
                target={href ? '_blank' : undefined}
                rel={href ? 'noopener noreferrer' : undefined}
                onClick={name === 'QQ' ? async () => {
                  try {
                    await navigator.clipboard.writeText(site.qq);
                    setCopyStatus('copied');
                  } catch {
                    setCopyStatus('error');
                  }
                } : undefined}
                aria-label={label}
                className={
                  'contact-link group w-full min-w-0 cursor-pointer flex flex-col items-center text-center rounded-2xl px-4 py-7 sm:py-10 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-surface ' +
                  (index > 0 ? 'border-t md:border-t-0 md:border-l border-white/10' : '')
                }
              >
                <span className={
                  'relative grid place-items-center w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-[2rem] shadow-[0_16px_36px_-18px_rgba(0,0,0,0.65)] transition-all duration-300 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:-rotate-3 ' + iconClass
                }>
                  <Icon className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true" />
                  {name === 'QQ' ? <Copy className="absolute right-3 top-3 w-4 h-4 opacity-0 group-hover:opacity-70 group-focus-visible:opacity-70 transition-opacity" aria-hidden="true" /> : <ArrowUpRight className="absolute right-3 top-3 w-4 h-4 opacity-0 group-hover:opacity-70 group-focus-visible:opacity-70 transition-opacity" aria-hidden="true" />}
                </span>
                <h3 className="mt-7 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-cream">{name}</h3>
                <span className="mt-3 font-mono text-xs sm:text-sm text-warm-light break-all">{detail}</span>
                <span className="mt-3 text-sm text-gray-soft transition-colors group-hover:text-cream">{description}</span>
              </Tag>
              );
            })}
          </div>
          <p role="status" aria-live="polite" className="min-h-6 mt-4 text-center text-sm text-warm-light">
            {copyStatus === 'copied' ? 'QQ 号已复制' : copyStatus === 'error' ? '请手动复制 QQ 号：' + site.qq : ''}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
