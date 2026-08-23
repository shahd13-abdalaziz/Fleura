// Backend returns raw numbers/ISO dates; these keep the Arabic display
// formatting in one place instead of repeating it in every page.

export function formatPrice(amount) {
  return `${amount} ر.س`;
}

export function formatDateArabic(isoString) {
  return new Date(isoString).toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatDateTimeArabic(isoString) {
  return new Date(isoString).toLocaleString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
