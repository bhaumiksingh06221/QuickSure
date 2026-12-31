/**
 * Global UI formatting helpers for currency, numbers, and dates
 */

export const formatCurrency = (amount) => {
  const numericAmount = Number(amount);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(Number.isFinite(numericAmount) ? numericAmount : 0);
};

export const formatRatingSummary = (rating, reviewCount) => {
  const numericRating = Number(rating);
  const numericReviewCount = Number(reviewCount);
  const hasReviews = Number.isFinite(numericRating) && numericRating > 0 &&
    Number.isFinite(numericReviewCount) && numericReviewCount > 0;

  if (!hasReviews) {
    return { hasReviews: false, ratingLabel: 'New', reviewLabel: 'No reviews yet' };
  }

  return {
    hasReviews: true,
    ratingLabel: numericRating.toFixed(1),
    reviewLabel: `${numericReviewCount} ${numericReviewCount === 1 ? 'review' : 'reviews'}`,
  };
};

const parseDate = (dateString) => {
  if (!dateString) return null;
  if (typeof dateString === 'string') {
    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString);
    if (dateOnly) {
      const [, year, month, day] = dateOnly.map(Number);
      const localDate = new Date(year, month - 1, day);
      if (localDate.getFullYear() !== year || localDate.getMonth() !== month - 1 || localDate.getDate() !== day) return null;
      return localDate;
    }
  }
  const date = new Date(dateString);
  return Number.isNaN(date.getTime()) ? null : date;
};

export const formatDateTime = (dateString) => {
  const date = parseDate(dateString);
  if (!date) return 'N/A';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const formatDate = (dateString) => {
  const date = parseDate(dateString);
  if (!date) return 'N/A';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
};
