// بيحوّل "2026-01-15" إلى "١٥ يناير ٢٠٢٦"
export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("ar-EG-u-nu-arab", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// بيحوّل "2026-01-15" إلى "١٥ يناير" (من غير سنة)
export function formatShortDate(dateString) {
  return new Date(dateString).toLocaleDateString("ar-EG-u-nu-arab", {
    day: "numeric",
    month: "long",
  });
}
