/** One strong colour per department. All pass 4.5:1 with white text. */
export const deptColors: Record<string, string> = {
  orthopedics: "#0B5FE8",
  pharmacy: "#0A7A58",
  "diagnostics-lab-services": "#0874A3",
  "emergency-trauma-care": "#D62839",
  "gynecology-obstetrics": "#C4307A",
  "internal-medicine": "#6440D8",
  "dermatology-cosmetology": "#BF4D0B",
  physiotherapy: "#0A7780",
};
export const deptColor = (slug: string) => deptColors[slug] ?? "#0B5FE8";
