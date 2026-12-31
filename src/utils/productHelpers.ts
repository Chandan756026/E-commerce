/* eslint-disable @typescript-eslint/no-explicit-any */

export interface Discount {
  name?: string;
  type?: string;
  value?: number;
}

export interface Variant {
  id?: number;
  sku?: string;
  price?: string | number;
  final_price?: number | string;
  discount?: Discount | null;
  stock?: number;
  color?: number;
  size?: number;
  images?: any[];
  color_display?: string;
  size_display?: string;
  weight?: string;
  length?: string;
  width?: string;
  height?: string;
  is_default?: boolean;
}

export interface Product {
  id?: number;
  name?: string;
  description?: string;
  slug?: string;
  gallery?: any[];
  image_url?: string | null;
  variants?: Variant[];
  price?: string | number;
  final_price?: string | number;
  stock?: number;
  discount?: Discount | null;
}

/**
 * Get default variant from a product, or return the first variant
 * If no variants exist, returns null
 */
export const getDefaultVariant = (product: Product): Variant | null => {
  if (!product?.variants || product.variants.length === 0) {
    return null;
  }
  return product.variants.find((v) => v.is_default) || product.variants[0];
};

/**
 * Get effective price, stock, discount, and variant ID for a product
 * Returns default variant data if variants exist, otherwise returns product-level data
 * Discount is extracted from variant.discount.value
 */
export const getProductDisplayData = (product: Product) => {
  const defaultVariant = getDefaultVariant(product);

  if (defaultVariant) {
    return {
      price: defaultVariant.price || product.price || "0",
      final_price: defaultVariant.final_price || product.final_price || "0",
      stock: defaultVariant.stock ?? product.stock ?? 0,
      discount: defaultVariant.discount?.value ?? null,
      variantId: defaultVariant.id,
    };
  }

  return {
    price: product.price || "0",
    final_price: product.final_price || "0",
    stock: product.stock ?? 0,
    discount: product.discount?.value ?? null,
    variantId: null,
  };
};
