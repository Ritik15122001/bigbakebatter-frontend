import { create } from 'zustand';
import { getHomeBanners, getPublishedBlogs, getFaqs, getReviews, getSettings, getAnnouncements } from '../services/contentService';

/** Marketing/site content fetched once at startup — banners, blog, FAQs, reviews, business info. */
export const useContentStore = create((set, get) => ({
  banners: [],
  announcements: [],
  blogs: [],
  faqs: [],
  reviews: [],
  settings: null,
  contentLoaded: false,
  contentError: null,

  fetchContent: async () => {
    if (get().contentLoaded) return;
    try {
      const [banners, blogs, faqs, reviews, settings, announcements] = await Promise.all([
        getHomeBanners(), getPublishedBlogs(), getFaqs(), getReviews(), getSettings(), getAnnouncements(),
      ]);
      set({ banners, announcements, blogs, faqs, reviews, settings, contentLoaded: true, contentError: null });
    } catch (err) {
      set({ contentError: err.message });
    }
  },
}));
