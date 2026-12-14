/**
 * Network protocol between client and game server.
 * Only the handshake exists for now; the full protocol is designed in SCRUM-21.
 */

/** Bump whenever a message shape changes in a way old clients can't read. */
export const PROTOCOL_VERSION = 1;

export interface HelloMessage {
  type: 'hello';
  protocol: number;
}

export interface WelcomeMessage {
  type: 'welcome';
  protocol: number;
  serverTime: number;
}

export interface ErrorMessage {
  type: 'error';
  code: 'protocol_mismatch' | 'bad_message';
  message: string;
}

export type ClientMessage = HelloMessage;
export type ServerMessage = WelcomeMessage | ErrorMessage;

/** Parse an incoming client message, returning null when it is not one we understand. */
export function parseClientMessage(raw: string): ClientMessage | null {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof data !== 'object' || data === null) return null;
  const msg = data as Record<string, unknown>;
  if (msg.type === 'hello' && typeof msg.protocol === 'number') {
    return { type: 'hello', protocol: msg.protocol };
  }
  return null;
}
