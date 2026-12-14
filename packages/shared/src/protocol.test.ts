import { describe, expect, it } from 'vitest';
import { PROTOCOL_VERSION, parseClientMessage } from './protocol.js';

describe('parseClientMessage', () => {
  it('accepts a valid hello', () => {
    expect(
      parseClientMessage(JSON.stringify({ type: 'hello', protocol: PROTOCOL_VERSION })),
    ).toEqual({ type: 'hello', protocol: PROTOCOL_VERSION });
  });

  it('rejects invalid JSON', () => {
    expect(parseClientMessage('{not json')).toBeNull();
  });

  it('rejects unknown types and missing fields', () => {
    expect(parseClientMessage(JSON.stringify({ type: 'jump' }))).toBeNull();
    expect(parseClientMessage(JSON.stringify({ type: 'hello' }))).toBeNull();
    expect(parseClientMessage('null')).toBeNull();
  });
});
