// Përkthimet shqip të të gjitha profileve, të bashkuara në një hartë.

import { alMenProfiles } from "./al-men.js";
import { alUnisexProfiles } from "./al-unisex.js";
import { alWomenProfiles } from "./al-women.js";

export const alProfiles = {
  ...alMenProfiles,
  ...alUnisexProfiles,
  ...alWomenProfiles,
};
