export const normalizeGuestCartQuantity = (quantity) => {
  const parsedQuantity = Number(quantity);
  if (!Number.isFinite(parsedQuantity)) return 1;
  return Math.min(10, Math.max(1, Math.floor(parsedQuantity)));
};

export const getCartVariantId = (variant) =>
  typeof variant === 'string' ? variant : variant?.id || variant?.variant_id;
