// Site-wide feature flags.

// Tashvi.ai is hidden everywhere (home, More, About, /present decks) until
// Arpit says otherwise. Flip to true to bring it all back.
export const SHOW_TASHVI = false;

// Current client work (Kalshi, Meriton, Standard Chartered) is hidden from the
// home grid for now. Off: home shows ZoomInfo, Arrive, J&J and HYPEX, and More
// gets UnstableML back in HYPEX's slot. Flip to true to restore the client cards.
export const SHOW_CLIENT_WORK = false;
