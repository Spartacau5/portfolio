// Site-wide feature flags.

// Tashvi.ai is hidden everywhere (home, More, About, /present decks) until
// Arpit says otherwise. Flip to true to bring it all back.
export const SHOW_TASHVI = false;

// Standard Chartered is still in progress, so its card stays off the home grid.
// While it is off, home shows HYPEX and More gets UnstableML back in HYPEX's slot.
export const SHOW_CLIENT_WORK = false;

// The Kalshi and Meriton cards on the home grid.
export const SHOW_STORIES = true;
