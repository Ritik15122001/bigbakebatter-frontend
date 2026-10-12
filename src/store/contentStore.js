import { create } from 'zustand';
import {
  getHomeBanners,
  getPublishedBlogs,
  getFaqs,
  getReviews,
  getSettings,
  getAnnouncements,
  getSiteContent,
} from '../services/contentService';

/**
 * Marketing/site content fetched once at startup — banners, blog, FAQs, reviews,
 * business info, and `site`: the admin-editable page copy keyed by section
 * (read it through `useSection(key)`, which falls back to local defaults).
 */
export const useContentStore = create((set, get) => ({
  banners: [],
  announcements: [],
  blogs: [],
  faqs: [],
  reviews: [],
  settings: null,
  site: null,
  contentLoaded: false,
  contentError: null,

  fetchContent: async () => {
    if (get().contentLoaded) return;
    try {
      const [banners, blogs, faqs, reviews, settings, announcements, site] = await Promise.all([
        getHomeBanners(), getPublishedBlogs(), getFaqs(), getReviews(), getSettings(), getAnnouncements(),
        // Page copy is optional: an older/unreachable API just means local defaults are used.
        getSiteContent().catch(() => null),
      ]);
      set({ banners, announcements, blogs, faqs, reviews, settings, site, contentLoaded: true, contentError: null });
    } catch (err) {
      set({ contentError: err.message });
    }
  },
}));
