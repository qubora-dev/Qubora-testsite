import React from 'react';

interface QuboraLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export const QuboraLogo: React.FC<QuboraLogoProps> = ({
  size = 32,
  showWordmark = true,
  className = '',
}) => {
  const idSuffix = React.useId().replace(/:/g, '');
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={`qSilver-${idSuffix}`} x1="10" y1="8" x2="50" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7F8FA" />
            <stop offset="45%" stopColor="#C5CBD4" />
            <stop offset="100%" stopColor="#8B93A1" />
          </linearGradient>
          <linearGradient id={`qPurple-${idSuffix}`} x1="30" y1="32" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9A82FF" />
            <stop offset="55%" stopColor="#7A5CFF" />
            <stop offset="100%" stopColor="#5636E0" />
          </linearGradient>
        </defs>
        {/* Outer Q ring */}
        <path
          d="M31 11C18.85 11 9 20.4 9 32C9 43.6 18.85 53 31 53C43.15 53 53 43.6 53 32C53 20.4 43.15 11 31 11ZM31 43.2C24.48 43.2 19.2 38.18 19.2 32C19.2 25.82 24.48 20.8 31 20.8C37.52 20.8 42.8 25.82 42.8 32C42.8 38.18 37.52 43.2 31 43.2Z"
          fill={`url(#qSilver-${idSuffix})`}
        />
        {/* Qubora violet diagonal ribbon tail */}
        <path
          d="M27.5 34.5L36.5 34.5L54.5 54.5L44.2 54.5L27.5 34.5Z"
          fill={`url(#qPurple-${idSuffix})`}
        />
        {/* Four-point star sparkle */}
        <path
          d="M52.5 8L54.2 13.3L59.5 15L54.2 16.7L52.5 22L50.8 16.7L45.5 15L50.8 13.3L52.5 8Z"
          fill={`url(#qSilver-${idSuffix})`}
        />
      </svg>
      {showWordmark && (
        <span className="font-display font-bold tracking-tight text-[#F7F8FA] text-lg leading-none whitespace-nowrap">
          Qubora
        </span>
      )}
    </span>
  );
};

interface EcosystemMarkProps {
  brand: string;
}

export const EcosystemMark: React.FC<EcosystemMarkProps> = ({ brand }) => {
  switch (brand) {
    case 'Microsoft':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="2" y="2" width="9" height="9" rx="1" />
          <rect x="13" y="2" width="9" height="9" rx="1" />
          <rect x="2" y="13" width="9" height="9" rx="1" />
          <rect x="13" y="13" width="9" height="9" rx="1" />
        </svg>
      );
    case 'Google':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z" />
        </svg>
      );
    case 'Apple':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
        </svg>
      );
    case 'NVIDIA':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M9.6 6.2v2.1c3.4.3 5.9 2.3 5.9 5.5 0 2.7-1.7 4.7-4.4 5.3v-1.7c1.7-.5 2.7-1.9 2.7-3.6 0-2.3-1.8-3.7-4.2-3.9v5.4c-1.5-.3-2.6-1.4-2.6-2.9 0-1.6 1.2-2.7 2.6-3V7.5C6.8 7.9 4.8 9.9 4.8 12.6c0 2.9 2.2 5.2 5.3 5.7v2.4C5.4 20.2 2 16.7 2 12.2 2 7.5 5.4 4.2 9.6 4.2v2zM13.5 4.2c4.9.5 8.5 4.2 8.5 8.8 0 4.5-3.5 8.1-8.2 8.7v-2c3.5-.6 6.2-3.3 6.2-6.7 0-3.5-2.8-6.4-6.5-6.8v-2z" />
        </svg>
      );
    case 'Binance':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2L7.8 6.2l1.6 1.6L12 5.2l2.6 2.6 1.6-1.6L12 2zm-6.2 6.2L3.2 10.8l2.6 2.6 2.6-2.6-2.6-2.6zm12.4 0l-2.6 2.6 2.6 2.6 2.6-2.6-2.6-2.6zM12 8.4L8.4 12 12 15.6 15.6 12 12 8.4zm-2.6 7.8L7.8 17.8 12 22l4.2-4.2-1.6-1.6L12 18.8l-2.6-2.6z" />
        </svg>
      );
    case 'Adobe':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14.7 3H21v18L14.7 3zM9.3 3H3v18L9.3 3zM12 9.6l4 9.4h-2.7l-1.2-3H9.3L12 9.6z" />
        </svg>
      );
    case 'OpenAI':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.4 9.9a5.2 5.2 0 0 0-.45-4.27 5.28 5.28 0 0 0-5.68-2.53A5.2 5.2 0 0 0 11.35 1a5.28 5.28 0 0 0-5.04 3.65 5.2 5.2 0 0 0-3.48 2.52 5.28 5.28 0 0 0 .65 6.19 5.2 5.2 0 0 0 .45 4.27 5.28 5.28 0 0 0 5.68 2.53A5.2 5.2 0 0 0 13.53 22a5.28 5.28 0 0 0 5.04-3.65 5.2 5.2 0 0 0 3.48-2.52 5.28 5.28 0 0 0-.65-6.19zm-7.87 10.7a3.9 3.9 0 0 1-2.51-.9l.13-.07 4.16-2.4a.68.68 0 0 0 .34-.59v-5.86l1.76 1.02a.06.06 0 0 1 .03.05v4.85a3.92 3.92 0 0 1-3.91 3.9zM4.94 17a3.88 3.88 0 0 1-.47-2.62l.13.07 4.16 2.4a.68.68 0 0 0 .68 0l5.08-2.93v2.03a.06.06 0 0 1-.03.05l-4.2 2.43A3.92 3.92 0 0 1 4.94 17zM3.85 7.9a3.9 3.9 0 0 1 2.04-1.71v4.94a.68.68 0 0 0 .34.59l5.08 2.93-1.76 1.02a.06.06 0 0 1-.06 0L5.3 13.24A3.92 3.92 0 0 1 3.85 7.9zm14.45 3.36l-5.08-2.93 1.76-1.02a.06.06 0 0 1 .06 0l4.2 2.43a3.91 3.91 0 0 1-.61 7.06v-4.95a.68.68 0 0 0-.33-.59zm1.75-2.64l-.13-.07-4.16-2.4a.68.68 0 0 0-.68 0L10 9.08V7.05a.06.06 0 0 1 .03-.05l4.2-2.43a3.91 3.91 0 0 1 5.82 4.05zM9.04 12.15l-1.76-1.02a.06.06 0 0 1-.03-.05V6.23a3.91 3.91 0 0 1 6.42-3l-.13.07-4.16 2.4a.68.68 0 0 0-.34.59v5.86zm.95-2.06L12 8.93l2.01 1.16v2.32L12 13.57l-2.01-1.16v-2.32z" />
        </svg>
      );
    case 'Meta':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.8 6C3.9 6 2 8.7 2 12.1c0 3.3 1.8 5.9 4.5 5.9 2.2 0 3.7-1.6 5.5-4.3 1.8 2.7 3.3 4.3 5.5 4.3 2.7 0 4.5-2.6 4.5-5.9C22 8.7 20.1 6 17.2 6c-2.2 0-3.7 1.5-5.2 3.8C10.5 7.5 9 6 6.8 6zm0 2.3c1.3 0 2.4 1.1 3.8 3.2-1.4 2.2-2.5 3.3-3.8 3.3-1.4 0-2.5-1.3-2.5-3.2 0-2 1.1-3.3 2.5-3.3zm10.4 0c1.4 0 2.5 1.3 2.5 3.3 0 1.9-1.1 3.2-2.5 3.2-1.3 0-2.4-1.1-3.8-3.3 1.4-2.1 2.5-3.2 3.8-3.2z" />
        </svg>
      );
    default:
      return null;
  }
};
