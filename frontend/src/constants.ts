import { Droplet, Wind, Flame, Sun, Zap, Moon, Check, Home, Users, Sword, Package, Ghost, Map } from 'lucide-react';

export const characters = [
  { id: '1', name: '芙宁娜', nameEn: 'Furina', element: 'hydro', weapon: '法器', rarity: 5, region: '枫丹', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCI2zO9kr4X4JOmMyTpzAnZZd5RAW5ufHjlQ5KfBA6oVHukYikWK491Ye00tUja7lUYw1m8Mkva0uQ8MJhadMeby086H54f-etsgZSHP100trEfTpXPxNt4JhdZ17IDNLD46thEpcMwOSlknuSbprrzrytMB6dYCImsCZWPGFSEl5w1CnupOcFPUepHwv5A7N1k2nxQ8UX_mDOjEtT9NUvFzgR5otvI-eZQ34iZdfw94hLN2EBUYwQjxBf-zEhR0QCso3yfA_29LGDr', collected: true },
  { id: '2', name: '那维莱特', nameEn: 'Neuvillette', element: 'hydro', weapon: '法器', rarity: 5, region: '枫丹', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCI2zO9kr4X4JOmMyTpzAnZZd5RAW5ufHjlQ5KfBA6oVHukYikWK491Ye00tUja7lUYw1m8Mkva0uQ8MJhadMeby086H54f-etsgZSHP100trEfTpXPxNt4JhdZ17IDNLD46thEpcMwOSlknuSbprrzrytMB6dYCImsCZWPGFSEl5w1CnupOcFPUepHwv5A7N1k2nxQ8UX_mDOjEtT9NUvFzgR5otvI-eZQ34iZdfw94hLN2EBUYwQjxBf-zEhR0QCso3yfA_29LGDr', collected: false },
  { id: '3', name: '枫原万叶', nameEn: 'Kaedehara Kazuha', element: 'anemo', weapon: '单手剑', rarity: 5, region: '稻妻', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAhuOzslPjATq4031qrjzNtk9g8NaT6zVBGiamAp9ppYPwK-LPVppdKesQk9-rhIrjysixFHSy6RTthN7K9umEZGrPtA_6jiqcBV7eUhOxwSu3FHrRjUcAsUw6Yevcnhw0USyWvAsNCexmS5k3PCG9Mi3y3qPCp_KDsh8TO8zPco1IApRDL4XaHHKqfDDn24nkYA5q1jZYx6eOsUp94ALgDWO9wtwcb5PJo2-HBr5ucI2_cKYoKOm5WvK-l5zf1LY_V2-vn0g6LdFg', collected: true },
  { id: '4', name: '砂糖', nameEn: 'Sucrose', element: 'anemo', weapon: '法器', rarity: 4, region: '蒙德', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8sgrb9soRbsSGICju0XnxLpBJ5YBb8LhIId_08r4Ul8HfC5eDCKjx-gGkCGVBr2kpn_U3uQ0GqUib12AkAt8augBub59hG889xC5IcoMIfZuAHRfqmPwDVl0hoWtzyfIIdA84ZckUkQeOGcnQPkZrk8CzKEn7Fn8LYzF22t3ZKj0MC1ttIWl-a1E1VBNcs1cERSpztpdShBPumyynu4BhLj1vR5t5wdt0ATqfNl6diiWQjdXUKyeJXsagpOomvn_QkXA0oWDV8zQU', collected: true },
  { id: '5', name: '胡桃', nameEn: 'Hu Tao', element: 'pyro', weapon: '长柄武器', rarity: 5, region: '璃月', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0Ck6K3czreKwBbvEkCJ_PB0xMXnrjJe3AdCNKDyZnNeVJMjhOg2h9H3lp0Cr7WCblqTorUrxrf28ysD-8jSe0xy7cJWvRaEkcnaSm-tZeFcSK3KKG-fF41kU5eDmWQp5TZOolzPoSQOKcdcQh_XlhGTu6-Ng51R05QHWrCrL1xYyo2lYwSgUCkZC0LSK2WVmvleciqJjrsOlmE1Oub9y83dqtxEWLi2JbAx6X3m2UDzP9lYHqCc9Kat01bdW1aVsHjIoBm_NcvfZ-', collected: true },
  { id: '6', name: '宵宫', nameEn: 'Yoimiya', element: 'pyro', weapon: '弓箭', rarity: 5, region: '稻妻', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0Ck6K3czreKwBbvEkCJ_PB0xMXnrnrjJe3AdCNKDyZnNeVJMjhOg2h9H3lp0Cr7WCblqTorUrxrf28ysD-8jSe0xy7cJWvRaEkcnaSm-tZeFcSK3KKG-fF41kU5eDmWQp5TZOolzPoSQOKcdcQh_XlhGTu6-Ng51R05QHWrCrL1xYyo2lYwSgUCkZC0LSK2WVmvleciqJjrsOlmE1Oub9y83dqtxEWLi2JbAx6X3m2UDzP9lYHqCc9Kat01bdW1aVsHjIoBm_NcvfZ-', collected: false },
  { id: '7', name: '荧', nameEn: 'Lumine', element: 'lumino', weapon: '单手剑', rarity: 5, region: '提瓦特', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDytKxM7BN-Sh0hOiPk3Iclmmg4VoLuuWcxi7OOsdpbRqAiJobCLnRNwwi9n6GagBqvBv1l86sw0pxRkITW-Kp2iEFbLj3RCZJcshZZL9MbPagOQO--0e3WXC5Dhw3bkpUvAgQHPN3fO6XKHC6MVmXbNVwvKnAyRQ-v-s0yQlpr5zkdEmF2dlfk4EANAafVCgF6RUC6GL2XlXPmsz794pLHSqyhEl5t6Jh6iqk90VYl8QdgRckO8pzzgWllexzcqk6ebLnR-mecscd4', collected: true },
  { id: '8', name: '雷电将军', nameEn: 'Raiden Shogun', element: 'electro', weapon: '长柄武器', rarity: 5, region: '稻妻', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAz9tKpSmWKIap8lGqjuf4gMrwCblnrHE2vUfsC8z1lj6aFUYPAuCbSPptKnH2UmmUJRT1KszUNFD10EJOHROEUq_fu0gwYDtUVN_9vTcse-x1I1d6ylL3LxMm9L66GpEix5vt-nKI9XZjXU6wCgvijsspx44n5bFsizV_4jYqhSF9M3Z15ES13aZkWhhHgnn9h9ZNmppFzMwalKF3XC79IvLl5LT9ElnzNW7opAM3qMWwT6X8_5Vobl8L7RON6sVD0x4N5CC1iGJn1', collected: false },
  { id: '9', name: '戴因斯雷布', nameEn: 'Dainsleif', element: 'umbro', weapon: '法器', rarity: 5, region: '须弥', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8sgrb9soRbsSGICju0XnxLpBJ5YBb8LhIId_08r4Ul8HfC5eDCKjx-gGkCGVBr2kpn_U3uQ0GqUib12AkAt8augBub59hG889xC5IcoMIfZuAHRfqmPwDVl0hoWtzyfIIdA84ZckUkQeOGcnQPkZrk8CzKEn7Fn8LYzF22t3ZKj0MC1ttIWl-a1E1VBNcs1cERSpztpdShBPumyynu4BhLj1vR5t5wdt0ATqfNl6diiWQjdXUKyeJXsagpOomvn_QkXA0oWDV8zQU', collected: false },
];

export const allCharacters = characters;

export const filters = [
  { id: 'all', label: '全部', icon: Check, color: '', bgClass: '' },
  { id: 'anemo', label: '风', icon: Wind, color: 'text-element-anemo', bgClass: 'bg-emerald-400', image: '/images/element/anemo.png' },
  { id: 'electro', label: '雷', icon: Zap, color: 'text-element-electro', bgClass: 'bg-purple-500', image: '/images/element/electro.png' },
  { id: 'hydro', label: '水', icon: Droplet, color: 'text-element-hydro', bgClass: 'bg-blue-400', image: '/images/element/hydro.png' },
  { id: 'pyro', label: '火', icon: Flame, color: 'text-element-pyro', bgClass: 'bg-red-500', image: '/images/element/pyro.png' },
  { id: 'lumino', label: '光', icon: Sun, color: 'text-element-lumino', bgClass: 'bg-yellow-400', image: '/images/element/lumino.png' },
  { id: 'umbro', label: '暗', icon: Moon, color: 'text-element-umbro', bgClass: 'bg-fuchsia-600', image: '/images/element/umbro.png' },
];

export const navGroups = [
  {
    title: '',
    items: [
      { id: 'home', label: '首页', icon: Home },
    ]
  },
  {
    title: '图鉴',
    items: [
      { id: 'characters', label: '角色', icon: Users },
      { id: 'weapons', label: '武器', icon: Sword },
      { id: 'magic_wedge', label: '魔之楔', icon: Package },
      { id: 'magic_spirit', label: '魔灵', icon: Ghost },
    ]
  },
  {
    title: '工具',
    items: [
      { id: 'map', label: '地图', icon: Map },
    ]
  }
];
