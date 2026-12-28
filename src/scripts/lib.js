import { getCollection } from 'astro:content';

export async function getAllTidbits() {
  return getCollection('tidbits');
}