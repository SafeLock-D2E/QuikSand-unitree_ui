import { zhCN } from './zh-CN';

export function t(key: string, fallback?: string): string {
  return zhCN[key] ?? fallback ?? key;
}

/** Detect preferred language. Currently only zh-CN is supported. */
export function currentLocale(): 'en' | 'zh-CN' {
  return 'zh-CN';
}
