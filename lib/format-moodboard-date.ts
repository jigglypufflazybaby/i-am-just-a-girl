export function formatMoodboardDate(date: Date = new Date()): string {
  const dateParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    dateParts.find((item) => item.type === type)?.value;
  const dayValue = part("day");
  const month = part("month");
  const year = part("year");
  const weekday = part("weekday");

  if (!dayValue || !month || !year || !weekday) {
    throw new Error("Unable to format today's date for the moodboard.");
  }

  const day = Number(dayValue);
  if (!Number.isInteger(day)) {
    throw new Error("Unable to format today's date for the moodboard.");
  }

  const suffix =
    day % 100 >= 11 && day % 100 <= 13
      ? "th"
      : day % 10 === 1
        ? "st"
        : day % 10 === 2
          ? "nd"
          : day % 10 === 3
            ? "rd"
            : "th";

  return `${day}${suffix} ${month} ${year} ${weekday}`;
}
