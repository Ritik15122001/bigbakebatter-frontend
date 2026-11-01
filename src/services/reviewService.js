import { api } from './api';
import { ENDPOINTS } from './endpoints';
import { withId, withIds } from './normalize';

/** Reviews the signed-in customer has written (any status). */
export async function getMyReviews() {
  return withIds(await api.get(ENDPOINTS.myReviews));
}

/** payload: { order, product, rating, text, occ } — order/product are Mongo ids. Starts as Pending. */
export async function submitReview(payload) {
  return withId(await api.post(ENDPOINTS.myReviews, payload));
}
