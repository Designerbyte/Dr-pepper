/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Flavor {
  id: string;
  name: string;
  description: string;
  color: string;
  accent: string;
  image: string;
}

export interface Testimonial {
  id: string;
  user: string;
  handle: string;
  avatar: string;
  content: string;
  platform: 'twitter' | 'instagram' | 'tiktok';
}

export interface MerchItem {
  id: string;
  name: string;
  price: string;
  image: string;
  category: string;
}
