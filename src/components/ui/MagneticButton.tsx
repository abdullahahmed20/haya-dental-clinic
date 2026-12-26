'use client';

import React, { useRef, useState } from 'react';
import { useMotionPreferences } from '@/hooks/useReducedMotion';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost-dark';
  children: React.ReactNode;
  className?: string;
}

export function MagneticButton({
  href,
  variant = 'primary',
  children,
  className = '',
  onClick,
  type = 'button',
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useMotionPreferences();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * 0.16, y: relY * 0.2 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const variantClasses = {
    primary:
      'cta-gold-glow bg-[#202020] text-[#FFFFFF] hover:bg-[#2B2927] shadow-[0_14px_34px_-12px_rgba(32,32,32,0.42)] hover:shadow-[0_18px_40px_-10px_rgba(198,166,107,0.45)]',
    secondary:
      'border border-[#202020]/20 bg-[#FFFFFF]/70 backdrop-blur-md text-[#202020] hover:border-[#C6A66B] hover:bg-[#FFFFFF]',
    'ghost-dark':
      'cta-gold-glow bg-[#C6A66B] text-[#202020] hover:bg-[#D4B67E] shadow-[0_12px_32px_-10px_rgba(198,166,107,0.5)]',
  }[variant];

  const baseClasses = `group relative inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium tracking-[0.06em] uppercase transition-all duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:ring-offset-2 ${variantClasses} ${className}`;

  const style: React.CSSProperties = prefersReducedMotion
    ? {}
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      };

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={baseClasses}
      >
        <span className="relative z-10 flex items-center gap-2.5">{children}</span>
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={baseClasses}
      {...rest}
    >
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
    </button>
  );
}
