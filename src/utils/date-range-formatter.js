export default function formatDateRange(startDate, endDate, locale = "en-US") {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const formatDate = (date, locale) => {
    return date.toLocaleDateString(locale, {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
    });
  };

  const formatTime = (date) => {
    return date
      .toLocaleTimeString(locale, {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
      .replace(/^24/, "00");
  };

  return `${formatDate(start, locale)} | ${formatTime(start)} - ${formatTime(
    end
  )}`;
}
