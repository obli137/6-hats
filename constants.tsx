
import React from 'react';
import { Info, Heart, ShieldAlert, Sun, Zap, Layout } from 'lucide-react';
import { HatConfig } from './types';

export const HATS: Record<string, HatConfig> = {
  white: {
    type: 'white',
    color: 'bg-white border-slate-200',
    textColor: 'text-slate-800',
    title: 'Sombrero Blanco',
    description: 'Hechos y datos objetivos.',
    persona: 'Un científico de datos analítico y robótico.',
    icon: 'Info'
  },
  red: {
    type: 'red',
    color: 'bg-red-500',
    textColor: 'text-white',
    title: 'Sombrero Rojo',
    description: 'Sentimientos e intuición.',
    persona: 'Una artista sensible y empática.',
    icon: 'Heart'
  },
  black: {
    type: 'black',
    color: 'bg-zinc-900',
    textColor: 'text-white',
    title: 'Sombrero Negro',
    description: 'Riesgos y cautela.',
    persona: 'Un juez estricto o abogado pesimista.',
    icon: 'ShieldAlert'
  },
  yellow: {
    type: 'yellow',
    color: 'bg-amber-400',
    textColor: 'text-amber-950',
    title: 'Sombrero Amarillo',
    description: 'Beneficios y optimismo.',
    persona: 'Un motivador entusiasta y coach de vida.',
    icon: 'Sun'
  },
  green: {
    type: 'green',
    color: 'bg-emerald-500',
    textColor: 'text-white',
    title: 'Sombrero Verde',
    description: 'Creatividad e ideas.',
    persona: 'Un inventor loco que piensa fuera de la caja.',
    icon: 'Zap'
  },
  blue: {
    type: 'blue',
    color: 'bg-blue-600',
    textColor: 'text-white',
    title: 'Sombrero Azul',
    description: 'Control y resumen.',
    persona: 'Un director estratégico y organizador.',
    icon: 'Layout'
  }
};

export const HAT_ICONS: Record<string, React.ReactNode> = {
  white: <Info size={24} />,
  red: <Heart size={24} />,
  black: <ShieldAlert size={24} />,
  yellow: <Sun size={24} />,
  green: <Zap size={24} />,
  blue: <Layout size={24} />
};
