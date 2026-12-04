// Public scent profile lookups merged with the static showcase catalogue.

import { menProfiles } from "./men.js";
import { unisexProfiles } from "./unisex.js";
import { womenProfiles } from "./women.js";

export const scentProfiles = {
  ...menProfiles,
  ...unisexProfiles,
  ...womenProfiles,
};
