export interface CartMergeResponse {
  cart_merged?: boolean;
  cart_item_count?: number;
  cart_merge_detail?: string;
}

export const logCartMerge = (
  source: string,
  data: CartMergeResponse | null | undefined,
) => {
  const payload = {
    cart_merged: data?.cart_merged,
    cart_item_count: data?.cart_item_count,
    cart_merge_detail: data?.cart_merge_detail,
  };

  if (data?.cart_merge_detail === "guest_cart_not_found") {
    console.warn(
      `[cart-merge] ${source}: guest id on this request did not match the guest cart`,
      payload,
    );
    return;
  }

  console.info(`[cart-merge] ${source}`, payload);
};
