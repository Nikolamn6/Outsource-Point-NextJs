import { Headset, MessageSquare } from 'lucide-react';

// The two service pages – single source for cards and internal links.
export const SERVICE_PAGES = {
  callCenter: {
    title: 'Кол-Център услуги',
    description: 'Входящи и изходящи линии, денонощна поддръжка, търговски кампании и проучвания.',
    href: '/kol-tsentar-uslugi/',
    Icon: Headset,
  },
  chat: {
    title: 'Управление на чат канали',
    description: 'Управление на WhatsApp, Viber, Messenger, Instagram и други платформи.',
    href: '/upravlenie-na-chat-kanali/',
    Icon: MessageSquare,
  },
};

// Which service each blog article is about (first = main topic of the article).
// New articles without an entry fall back to their category.
const BLOG_POST_SERVICES = {
  'zashto-da-autsorsnete-kol-tsentar': ['callCenter', 'chat'],
  'vhodyashta-vs-izhodyashta-liniya': ['callCenter', 'chat'],
  'upravlenie-na-chat-kanali': ['chat', 'callCenter'],
  'nps-i-udovletvorenost-na-klientite': ['callCenter', 'chat'],
  'telemarketing-dobri-praktiki': ['callCenter', 'chat'],
  '24-7-hotline-podrazhka': ['callCenter', 'chat'],
};

export const getServicesForPost = (post) => {
  const keys =
    BLOG_POST_SERVICES[post.slug] ||
    (post.category === 'Чат канали' ? ['chat', 'callCenter'] : ['callCenter', 'chat']);
  return keys.map((k) => SERVICE_PAGES[k]);
};
