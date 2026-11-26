// Phase 2 Decoupled Menu Service Layer
// Pre-architected to seamlessly swap local dataset for Express/MongoDB endpoints (e.g. fetch('/api/menu'))

import { MENU_ITEMS, MENU_CATEGORIES, SIGNATURE_DISHES } from '../data/menuData.js';

export const menuService = {
  /**
   * Fetches all menu items (asynchronous Promise structure for Phase 2 API drop-in)
   */
  async getAllDishes() {
    return Promise.resolve([...MENU_ITEMS]);
  },

  /**
   * Fetches all category metadata
   */
  getCategories() {
    return [...MENU_CATEGORIES];
  },

  /**
   * Fetches signature creations
   */
  async getSignatureDishes() {
    return Promise.resolve([...SIGNATURE_DISHES]);
  },

  /**
   * Fetches a single dish by ID
   */
  async getDishById(id) {
    const dish = MENU_ITEMS.find((item) => item.id === id);
    return Promise.resolve(dish || null);
  },

  /**
   * Comprehensive filtering engine supporting:
   * - Category: 'all', cuisine ('french', 'tamil-specials', 'indian'), or course ('starters', 'main-course', 'desserts', 'beverages')
   * - Dietary: 'all', 'veg', 'non-veg'
   * - Search: text query across name, subtitle, description, tags, and pairings
   */
  filterDishes(dishes, { category = 'all', dietary = 'all', search = '' } = {}) {
    return dishes.filter((dish) => {
      // 1. Category Filter Check
      let matchesCategory = true;
      if (category !== 'all') {
        const catMeta = MENU_CATEGORIES.find((c) => c.id === category);
        if (catMeta) {
          if (catMeta.filterType === 'cuisine') {
            matchesCategory = dish.cuisine === category;
          } else if (catMeta.filterType === 'course') {
            matchesCategory = dish.course === category;
          }
        } else {
          matchesCategory = dish.cuisine === category || dish.course === category;
        }
      }

      // 2. Dietary Filter Check
      let matchesDietary = true;
      if (dietary === 'veg') {
        matchesDietary = dish.isVeg === true;
      } else if (dietary === 'non-veg') {
        matchesDietary = dish.isVeg === false;
      }

      // 3. Search Query Check
      let matchesSearch = true;
      if (search && search.trim() !== '') {
        const query = search.toLowerCase().trim();
        const searchableText = [
          dish.name,
          dish.subtitle || '',
          dish.description,
          dish.pairing || '',
          dish.cuisine,
          dish.course,
          ...(dish.tags || [])
        ].join(' ').toLowerCase();

        matchesSearch = searchableText.includes(query);
      }

      return matchesCategory && matchesDietary && matchesSearch;
    });
  }
};
