export const MAX_CART_QUANTITY = 10;

export const normalizeGuestCartQuantity = (quantity) => {
  const parsedQuantity = Number(quantity);
  if (!Number.isFinite(parsedQuantity)) return 1;
  return Math.min(MAX_CART_QUANTITY, Math.max(1, Math.floor(parsedQuantity)));
};

export const parseGuestCartItems = (storedCart) => {
  try {
    const items = JSON.parse(storedCart || '[]');
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
};

export const addGuestCartQuantity = (item, quantity) => {
  const currentQuantity = normalizeGuestCartQuantity(item.quantity);
  const nextQuantity = Math.min(
    MAX_CART_QUANTITY,
    currentQuantity + normalizeGuestCartQuantity(quantity)
  );
  return {
    ...item,
    quantity: nextQuantity,
    total_price: Number(item.unit_price || 0) * nextQuantity,
  };
};

export const getCartVariantId = (variant) =>
  typeof variant === 'string' ? variant : variant?.id || variant?.variant_id;
