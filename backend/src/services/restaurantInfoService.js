import { readJson } from './fileService.js';

export async function getRestaurantInfo() {
  return readJson('restaurantInfo.json');
}
