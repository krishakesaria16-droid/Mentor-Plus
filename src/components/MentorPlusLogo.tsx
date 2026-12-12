import React from 'react';

interface MentorPlusLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Preserves the signature Mentor+ brain-in-head silhouette illustration
 * and MENTOR+ wordmark with the original warm yellow (#F4C430) brand accent.
 */
export const MentorPlusLogo: React.FC<MentorPlusLogoProps> = ({
  variant = 'light',
  compact = false,
  className = '',
}) => {
  const isDark = variant === 'dark';
  const primaryInk = isDark ? '#FFFFFF' : '#183153';
  const headFill = isDark ? '#244572' : '#183153';
  const brandYellow = '#F4C430';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Side-profile silhouette of a learner's head */}
        <path
          d="M24.2 5.5C14.7 5.5 8 12.2 8 21.1C8 25.4 9.9 29.1 12.6 31.8C13.6 32.8 14.2 34.1 14.2 35.6V40.5C14.2 41.6 15.1 42.5 16.2 42.5H28.8C29.9 42.5 30.8 41.6 30.8 40.5V37.2H33.6C35.8 37.2 37.5 35.5 37.6 33.3L37.8 29.6L40.2 28.4C41.2 27.9 41.4 26.6 40.7 25.7L38.3 22.6C38.4 22.1 38.5 21.6 38.5 21.1C38.5 12.2 32.6 5.5 24.2 5.5Z"
          fill={headFill}
        />
        {/* Illuminated brain motif inside the head preserving signature Mentor+ yellow */}
        <path
          d="M20.4 12.4C17.8 12.4 15.8 14.4 15.8 16.9C14.3 17.5 13.4 19 13.6 20.7C13.8 22.4 15.2 23.7 16.9 23.9C17.4 25.8 19.2 27.1 21.3 27.1H23.1V12.8C22.2 12.5 21.3 12.4 20.4 12.4Z"
          fill={brandYellow}
        />
        <path
          d="M25.3 12.8V27.1H26.7C28.8 27.1 30.6 25.8 31.1 23.9C32.8 23.7 34.1 22.3 34.2 20.6C34.3 19 33.4 17.5 31.9 16.9C31.9 14.4 29.9 12.4 27.3 12.4C26.6 12.4 25.9 12.5 25.3 12.8Z"
          fill={brandYellow}
          opacity="0.92"
        />
        {/* Subtle neural sulci lines */}
        <path
          d="M17.8 18.2C18.9 18.2 19.7 19 19.7 20.1M29.8 18.2C28.7 18.2 27.9 19 27.9 20.1M19.5 22.8C20.4 22.8 21.1 23.4 21.1 24.2M28.1 22.8C27.2 22.8 26.5 23.4 26.5 24.2"
          stroke={headFill}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Small '+' spark accent */}
        <path
          d="M24.2 29.8V34.2M22 32H26.4"
          stroke={brandYellow}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>

      <span
        className="font-display font-extrabold tracking-[-0.03em] leading-none whitespace-nowrap"
        style={{
          color: primaryInk,
          fontSize: compact ? '1.2rem' : '1.375rem',
        }}
      >
        MENTOR
        <span style={{ color: brandYellow }} className="ml-0.5 inline-block">
          +
        </span>
      </span>
    </span>
  );
};
