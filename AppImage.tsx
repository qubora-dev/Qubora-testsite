import React, { useState } from 'react';
import { AppWindow, Gamepad2, Shield } from 'lucide-react';
import { AppSectionType } from '../data/catalog';

interface AppIconProps {
  src: string;
  name: string;
  type: AppSectionType;
  accentColor?: string;
  sizeClass?: string;
  roundedClass?: string;
}

export const AppIcon: React.FC<AppIconProps> = ({
  src,
  name,
  type,
  accentColor = '#7A5CFF',
  sizeClass = 'w-14 h-14',
  roundedClass = 'rounded-2xl',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const FallbackIcon = type === 'game' ? Gamepad2 : type === 'crypto' ? Shield : AppWindow;
    return (
      <div
        className={`${sizeClass} ${roundedClass} shrink-0 flex items-center justify-center border border-white/10 bg-[#15131F]`}
        style={{ backgroundImage: `radial-gradient(circle at top left, ${accentColor}26, transparent 70%)` }}
        aria-label={`${name} icon`}
      >
        <FallbackIcon className="w-6 h-6 text-[#F7F8FA]" />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} ${roundedClass} shrink-0 overflow-hidden border border-white/10 bg-[#15131F] shadow-sm`}
    >
      <img
        src={src}
        alt={`${name} icon`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

interface ScreenshotImageProps {
  src: string;
  alt: string;
  title: string;
  accentColor?: string;
  className?: string;
}

export const ScreenshotImage: React.FC<ScreenshotImageProps> = ({
  src,
  alt,
  title,
  accentColor = '#7A5CFF',
  className = 'w-full h-full object-cover',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-4 bg-[#15131F] border border-white/10 text-center"
        style={{ backgroundImage: `radial-gradient(circle at center, ${accentColor}22, transparent 75%)` }}
      >
        <AppWindow className="w-6 h-6 text-[#A7ADB8] mb-2" />
        <span className="text-xs font-medium text-[#A7ADB8]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
