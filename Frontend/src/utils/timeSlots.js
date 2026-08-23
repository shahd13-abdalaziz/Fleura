// The UI shows friendly time ranges; the backend just wants one ISO
// DeliveryTime. We map each slot to its start hour (24h) to build that.
export const timeSlots = [
  { label: "10:00 ص - 12:00 م", startHour: 10 },
  { label: "12:00 م - 02:00 م", startHour: 12 },
  { label: "02:00 م - 04:00 م", startHour: 14 },
  { label: "04:00 م - 06:00 م", startHour: 16 },
];

// dateString: "YYYY-MM-DD" from an <input type="date">
// slotLabel: one of the labels above
export function buildDeliveryTimeIso(dateString, slotLabel) {
  const slot = timeSlots.find((s) => s.label === slotLabel) || timeSlots[0];
  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(year, (month || 1) - 1, day || 1, slot.startHour, 0, 0);
  return date.toISOString();
}
