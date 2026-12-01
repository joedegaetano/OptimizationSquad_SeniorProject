/* Contains reusable helperr functions for the Puzzle page.
   This function handles common operation as it build the inital
   Code shown in the mission editor. */

export function getStarterCode(mission) {
  return (
    mission?.codeParts
      ?.filter((part) => part.type === "text")
      .map((part) => part.value)
      .join("") ?? ""
  );
}
