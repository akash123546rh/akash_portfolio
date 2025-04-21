import { useEffect, useState } from 'react';
import { useTheme as useNextTheme } from 'next-themes';

export function useTheme() {
  const { theme, setTheme, systemTheme } = useNextTheme();
  const [mounted, setMounted] = useState(false);
  
  // Ensure we're mounted to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Get the current effective theme accounting for system preference
  const currentTheme = mounted ? theme === 'system' ? systemTheme : theme : undefined;
  
  return {
    theme: currentTheme,
    setTheme,
    isDark: currentTheme === 'dark',
    isLight: currentTheme === 'light',
    toggle: () => setTheme(currentTheme === 'dark' ? 'light' : 'dark'),
    mounted
  };
}
