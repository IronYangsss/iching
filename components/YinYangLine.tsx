import React from 'react';

interface YinYangLineProps {
  isYang: boolean; // 1 = Yang (Solid), 0 = Yin (Broken)
  colorClass?: string;
  heightClass?: string;
}

export const YinYangLine: React.FC<YinYangLineProps> = ({ 
  isYang, 
  colorClass = "bg-ink-800",
  heightClass = "h-3 md:h-4"
}) => {
  if (isYang) {
    // Solid Line
    return (
      <div className={`w-full ${heightClass} ${colorClass} rounded-sm shadow-sm`} />
    );
  } else {
    // Broken Line
    return (
      <div className="flex w-full justify-between gap-4 md:gap-6">
        <div className={`w-[42%] ${heightClass} ${colorClass} rounded-sm shadow-sm`} />
        <div className={`w-[42%] ${heightClass} ${colorClass} rounded-sm shadow-sm`} />
      </div>
    );
  }
};