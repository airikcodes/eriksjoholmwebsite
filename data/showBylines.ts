// Who is on each show, as printed under the title (Stories cards and show page headers).
// Rule: when more than one person is on a show, list everyone and lead with the main teller; Erik is the supporting musician there.
// Kept in this small file so the client-side cards (components/ShowWindow.tsx) do not bundle all of data/shows.ts;
// data/shows.ts reads it into each show's `byline` field.
export const SHOW_BYLINES: Record<string, string> = {
  glenn: "Erik Sjøholm",
  donkey: "Raphael Rodan & Erik Sjøholm",
  freedombird: "Kathleen Rappolt & Erik Sjøholm",
  fox: "Erik Sjøholm",   // DRAFT for Erik: "Nick Hennessey & Erik Sjøholm" not confirmed; today's bookable version is Erik's solo part
  myths: "Erik Sjøholm",
  whistler: "Raphael Rodan & Erik Sjøholm",
  onlyyou: "Pleun van Vliet & Erik Sjøholm",
  luck: "Kathleen Rappolt & Erik Sjøholm",
  silaba: "Naomi Namutebi, Betal Özay & Erik Sjøholm",
};
