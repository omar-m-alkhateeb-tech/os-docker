export function money(cents: string | number) {
  return (
    (Number(cents) / 100).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " ₪"
  );
}
export const months = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];
export function today() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Hebron" }).format(
    new Date(),
  );
}
