import { create } from 'storybook/theming';

export type StorybookThemeValue = 'dark' | 'light' | 'system';
export type StorybookResolvedTheme = Exclude<StorybookThemeValue, 'system'>;
export const STORYBOOK_THEME_CHANGE_EVENT = 'uikit/theme-change';

const STORAGE_KEY = 'theme';

const getPublicAssetPath = (path: string) => {
  if (typeof document === 'undefined') return path;
  return new URL(path, document.baseURI).href;
};

const DARK_LOGO_PATH = getPublicAssetPath('brand/dark-logo-full.png');
const LIGHT_LOGO_PATH = getPublicAssetPath('brand/light-logo-full.png');

export const storybookLightTheme = create({
  base: 'light',
  fontBase: "'Nunito Variable', system-ui, sans-serif",
  brandTitle: 'juniorsbootcamp',
  brandImage: DARK_LOGO_PATH,
  brandTarget: '_self',
  brandUrl: '/',
  colorPrimary: '#141414',
  colorSecondary: '#8b5cf6',
  appBg: '#fbfbfb',
  appContentBg: '#fbfbfb',
  appPreviewBg: '#fbfbfb',
  appBorderColor: '#ebebeb',
  appBorderRadius: 8,
  textColor: '#141414',
  textInverseColor: '#fbfbfb',
  barTextColor: '#969696',
  barSelectedColor: '#141414',
  barHoverColor: '#2e2e2e',
  barBg: '#fbfbfb',
  inputBg: '#fbfbfb',
  inputBorder: '#ebebeb',
  inputTextColor: '#141414',
  inputBorderRadius: 8
});

export const storybookDarkTheme = create({
  base: 'dark',
  fontBase: "'Nunito Variable', system-ui, sans-serif",
  brandTitle: 'juniorsbootcamp',
  brandImage: LIGHT_LOGO_PATH,
  brandTarget: '_self',
  brandUrl: '/',
  colorPrimary: '#f5f5f5',
  colorSecondary: '#a78bfa',
  appBg: '#141414',
  appContentBg: '#141414',
  appPreviewBg: '#141414',
  appBorderColor: '#2e2e2e',
  appBorderRadius: 8,
  textColor: '#fbfbfb',
  textInverseColor: '#141414',
  barTextColor: '#d4d4d4',
  barSelectedColor: '#fbfbfb',
  barHoverColor: '#f5f5f5',
  barBg: '#141414',
  inputBg: '#141414',
  inputBorder: '#2e2e2e',
  inputTextColor: '#fbfbfb',
  inputBorderRadius: 8
});

export const isStorybookThemeValue = (value: string | null): value is StorybookThemeValue =>
  value === 'light' || value === 'dark' || value === 'system';

export const getStoredStorybookTheme = () => {
  if (typeof window === 'undefined') return 'system';
  const storedTheme = window.localStorage.getItem(STORAGE_KEY);
  return isStorybookThemeValue(storedTheme) ? storedTheme : 'system';
};

export const getSystemStorybookTheme = (): StorybookResolvedTheme => {
  if (typeof window === 'undefined') return 'light';
  if (!window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const resolveStorybookTheme = (
  value: StorybookThemeValue = getStoredStorybookTheme()
): StorybookResolvedTheme => (value === 'system' ? getSystemStorybookTheme() : value);

export const getStorybookTheme = (value?: StorybookThemeValue) =>
  resolveStorybookTheme(value) === 'dark' ? storybookDarkTheme : storybookLightTheme;
