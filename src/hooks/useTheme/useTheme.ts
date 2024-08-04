'use client';

import { getCookies } from '@/utils/getCookies';
import { useState } from 'react';

const getTheme = () => {
  const { theme = 'detect' } = getCookies();
  return theme;
};

const setTheme = (value: string) => {
  document.cookie = `theme=${value}; SameSite=Lax`;
  document.documentElement.dataset['theme'] = value;
};

export const useTheme = () => {
  const [current, setCurrent] = useState(getTheme());

  return {
    setTheme: (value: string) => {
      setCurrent(value);
      setTheme(value);
    },
    theme: current,
  };
};
