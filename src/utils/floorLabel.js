// The mobile app stores floors 1-based: 1 = ground floor, 2 = 1st floor, ...
const LABELS = ["Ground floor", "1st floor", "2nd floor", "3rd floor", "4th floor", "5th floor"];

export const floorLabel = (floorNo) => {
  if (floorNo === undefined || floorNo === null || floorNo === "") return "-";
  const index = Math.max(Number(floorNo) - 1, 0);
  return LABELS[index] || "More than 5th floor";
};
