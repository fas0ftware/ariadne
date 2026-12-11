import { useColorScheme } from 'react-native';
import { useSettings } from '../lib/SettingsContext';

// FA Software black & white theme: only black, white and grey. Greys are only used for secondary
// text, lines and surfaces. "System" (the default) follows the phone; the choice is kept in settings.
const light = {
  background: '#FFFFFF',
  text: '#000000',
  muted: '#4A4A4A',
  faint: '#9E9E9E',
  border: '#D4D4D4',
  surface: '#F5F5F5',
  inverseBackground: '#000000',
  inverseText: '#FFFFFF',
};

const dark: typeof light = {
  background: '#000000',
  text: '#FFFFFF',
  muted: '#B5B5B5',
  faint: '#6B6B6B',
  border: '#2E2E2E',
  surface: '#0E0E0E',
  inverseBackground: '#FFFFFF',
  inverseText: '#000000',
};

export type Colors = typeof light;

export const fonts = {
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semibold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
  // JetBrains Mono for labels, numbers and data
  mono: 'JetBrainsMono_400Regular',
  monoMedium: 'JetBrainsMono_500Medium',
};

export function useTheme(): { colors: Colors; isDark: boolean } {
  const system = useColorScheme();
  const { settings } = useSettings();
  const isDark = settings.theme === 'system' ? system === 'dark' : settings.theme === 'dark';
  return { colors: isDark ? dark : light, isDark };
}
