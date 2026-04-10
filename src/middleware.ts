import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';
 
export default createMiddleware(routing);
 
export const config = {
  // Танҳо ба ҳамин роҳҳо кор мекунад (файлҳои статикӣ ба монанди расмҳо дохил намешаванд)
  matcher: ['/', '/(tg|en)/:path*']
};
