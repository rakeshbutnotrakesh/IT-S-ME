import React, { useId } from 'react';
import { motion } from 'framer-motion';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  showWordmark?: boolean;
  className?: string;
}

/**
 * Architectural "R" monogram emblem with layered light, gradient stroke,
 * diagonal glass sheen sweep, and spring hover micro-interactions.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showWordmark = true,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const legGradId = `r-leg-${uid}`;
  const glowGradId = `r-glow-${uid}`;
  const borderGradId = `r-border-${uid}`;

  const dimensions = size === 'sm' ? 'w-[28px] h-[28px]' : 'w-[32px] h-[32px]';

  return (
    <span className={`group/logo inline-flex items-center gap-2.5 select-none ${className}`}>
      <motion.span
        whileHover={{ scale: 1.08, rotate: -4 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
        className={`relative inline-flex items-center justify-center ${dimensions} rounded-[10px] bg-[#121518] dark:bg-[#191E24] overflow-hidden shadow-[0_2px_10px_-2px_rgba(49,94,245,0.28)] group-hover/logo:shadow-[0_0_20px_-3px_var(--accent)] transition-shadow duration-300`}
      >
        {/* Diagonal Glass Sheen Sweep Effect */}
        <motion.span
          aria-hidden="true"
          initial={{ x: '-140%' }}
          animate={{ x: ['-140%', '160%'] }}
          transition={{
            duration: 1.35,
            repeat: Infinity,
            repeatDelay: 4.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />

        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="relative z-10 w-full h-full"
        >
          <defs>
            <linearGradient id={legGradId} x1="13" y1="16" x2="23" y2="25" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--accent)" />
              <stop offset="100%" stopColor="var(--secondary)" />
            </linearGradient>

            <radialGradient id={glowGradId} cx="50%" cy="55%" r="55%">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.38" />
              <stop offset="55%" stopColor="var(--secondary)" stopOpacity="0.14" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </radialGradient>

            <linearGradient id={borderGradId} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
              <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--secondary)" stopOpacity="0.28" />
            </linearGradient>
          </defs>

          {/* Subtle Hairline Gradient Rim */}
          <rect
            x="0.75"
            y="0.75"
            width="30.5"
            height="30.5"
            rx="9.25"
            stroke={`url(#${borderGradId})`}
            strokeWidth="1.2"
          />

          {/* Ambient Core Backlight */}
          <circle
            cx="16"
            cy="17"
            r="11.5"
            fill={`url(#${glowGradId})`}
            className="opacity-70 group-hover/logo:opacity-100 transition-opacity duration-300"
          />

          {/* Architectural R — Crisp Vertical Stem & Curved Bowl */}
          <motion.path
            d="M 10 23.5 V 8.5 H 16.5 C 19.9 8.5 21.8 10.2 21.8 13.1 C 21.8 16 19.9 17.7 16.5 17.7 H 10"
            stroke="#F8F8F5"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            whileHover={{ pathLength: [0.85, 1] }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Dynamic Accent Gradient R Kick-Leg */}
          <path
            d="M 15.2 17.7 L 22.1 23.5"
            stroke={`url(#${legGradId})`}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/logo:translate-x-[0.8px] group-hover/logo:translate-y-[0.4px]"
          />
        </svg>
      </motion.span>

      {showWordmark && (
        <span className="font-heading font-extrabold tracking-[-0.03em] text-[var(--text-primary)] leading-none">
          RKM
          <span className="text-[var(--accent)]">.</span>
        </span>
      )}
    </span>
  );
};
