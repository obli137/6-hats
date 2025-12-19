
import React from 'react';
import { HATS, HAT_ICONS } from '../constants';
import { AnalysisResponse } from '../types';

interface HatCardProps {
  analysis: AnalysisResponse;
}

const HatCard: React.FC<HatCardProps> = ({ analysis }) => {
  const config = HATS[analysis.hat];
  if (!config) return null;

  return (
    <div className={`rounded-3xl p-6 mb-4 shadow-sm border ${config.color} ${config.textColor} perspective-card`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-xl bg-black/10 flex items-center justify-center`}>
          {HAT_ICONS[analysis.hat]}
        </div>
        <div>
          <h3 className="text-lg font-bold leading-none">{config.title}</h3>
          <p className="text-[10px] opacity-75 uppercase tracking-wider font-semibold mt-1">
            Perspectiva: {config.description}
          </p>
        </div>
      </div>
      <div className="text-sm leading-relaxed space-y-2 opacity-95">
        {analysis.content.split('\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </div>
  );
};

export default HatCard;
