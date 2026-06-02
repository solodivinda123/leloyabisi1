/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Member {
  id: string;
  name: string;
  role: string;
  belt: string;
  dan?: number;
  colorHex: string; // The primary color representation of the belt
  avatarUrl: string;
  bio?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  tag: string;
  imageUrl: string;
}

export interface CompetitionEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  description: string;
  image: string;
  price?: string;
  slotsLeft?: number;
}

export interface Project {
  title: string;
  description: string;
  timeline: string;
  iconName: string;
  details: string[];
}
