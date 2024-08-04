'use client';

import { useTheme } from '@/hooks/useTheme/useTheme';

export const ThemeSwitcher = () => {
  const { setTheme, theme } = useTheme();

  return (
    <select
      onChange={(event) => {
        setTheme(event.target.value);
      }}
      value={theme}
    >
      <option value="detect">Automatisch</option>
      <option value="light">Hell</option>
      <option value="dark">Dunkel</option>
    </select>
  );
};
