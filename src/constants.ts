/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Flavor, Testimonial, MerchItem } from './types';

export const COLORS = {
  primary: '#711F25',
  primaryDark: '#4A0E0E',
  accent: '#D41217',
  silver: '#C0C0C0',
  cream: '#F5F5F5',
  black: '#0A0A0A',
};

export const FLAVORS: Flavor[] = [
  {
    id: 'original',
    name: 'Dr Pepper Original',
    description: 'The legendary blend of 23 flavors. Often imitated, never duplicated.',
    color: '#711F25',
    accent: '#D41217',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'cherry',
    name: 'Dr Pepper Cherry',
    description: 'The classic taste you love with a smooth cherry finish.',
    color: '#550000',
    accent: '#FF0000',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2114&auto=format&fit=crop',
  },
  {
    id: 'cream-soda',
    name: 'Dr Pepper & Cream Soda',
    description: 'The perfect harmony of 23 flavors and smooth cream soda.',
    color: '#D4AF37',
    accent: '#F5F5DC',
    image: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?q=80&w=1974&auto=format&fit=crop',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    user: 'Alex Rivera',
    handle: '@alexdrpepper',
    avatar: 'https://i.pravatar.cc/150?u=alex',
    content: 'Nothing beats that first sip of a cold Dr Pepper. 23 flavors of perfection. #OneOfAKind',
    platform: 'twitter',
  },
  {
    id: '2',
    user: 'Sarah Jenkins',
    handle: '@sj_coolsoda',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    content: 'The new Cherry flavor is absolutely elite. New favorite drink secured. 🍒🔥',
    platform: 'instagram',
  },
  {
    id: '3',
    user: 'Marcus Chen',
    handle: '@marcustoken',
    avatar: 'https://i.pravatar.cc/150?u=marcus',
    content: 'Dr Pepper & Cream Soda is the only thing getting me through this week. Absolute legend.',
    platform: 'tiktok',
  },
];

export const MERCH: MerchItem[] = [
  {
    id: 'm1',
    name: 'Vintage Logo Hoodie',
    price: '$65.00',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1974&auto=format&fit=crop',
    category: 'Apparel',
  },
  {
    id: 'm2',
    name: 'Signature Beanie',
    price: '$28.00',
    image: 'https://images.unsplash.com/photo-1576878327471-19bd8959bc3d?q=80&w=1974&auto=format&fit=crop',
    category: 'Accessories',
  },
  {
    id: 'm3',
    name: 'Collectible 23 Pack',
    price: '$120.00',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2070&auto=format&fit=crop',
    category: 'Collectibles',
  },
];
