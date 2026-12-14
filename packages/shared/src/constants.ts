/** Default port the game server listens on (overridable with the PORT env var). */
export const DEFAULT_SERVER_PORT = 8787;

/** Fixed simulation step shared by client and server, in seconds (60 Hz). */
export const FIXED_TIMESTEP = 1 / 60;

/** Rooms hold between MIN_PLAYERS and MAX_PLAYERS racers. */
export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 8;
