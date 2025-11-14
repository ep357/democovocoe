'use client';

import { FireworksBackground } from "./fireworks-background";

import { useTheme } from 'next-themes';
const FireworksBackgroundDemo = () => {
  const { resolvedTheme: theme } = useTheme();
 
  return (
    <FireworksBackground
      className="absolute inset-0 flex items-center justify-center rounded-xl"
      color={theme === 'dark' ? 'white' : 'black'}
    />
  );
};
export default FireworksBackgroundDemo;