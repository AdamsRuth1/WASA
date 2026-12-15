import React from 'react';

interface SignalsCrestProps {
  className?: string;
  size?: number;
}

export const SignalsCrest: React.FC<SignalsCrestProps> = ({ className = '', size = 56 }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-full overflow-hidden border-2 border-[#D4AF37] bg-[#062B22] shadow-[0_4px_14px_rgba(212,175,55,0.45)] flex items-center justify-center shrink-0 ${className}`}
    >
      <img
        src="/images/signals-logo.jpg"
        alt="Nigerian Army Signals Logo"
        className="w-full h-full object-cover"
      />
    </div>
  );
};
