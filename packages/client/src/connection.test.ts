import { describe, expect, it } from 'vitest';
import { DEFAULT_SERVER_PORT } from '@dino/shared';
import { serverUrlFrom } from './connection.js';

describe('serverUrlFrom', () => {
  it('uses ws on http pages', () => {
    expect(serverUrlFrom({ protocol: 'http:', hostname: 'localhost' })).toBe(
      `ws://localhost:${DEFAULT_SERVER_PORT}`,
    );
  });

  it('uses wss on https pages', () => {
    expect(serverUrlFrom({ protocol: 'https:', hostname: 'dino.example' })).toBe(
      `wss://dino.example:${DEFAULT_SERVER_PORT}`,
    );
  });

  it('prefers an explicit override', () => {
    expect(serverUrlFrom({ protocol: 'https:', hostname: 'x' }, 'wss://game.example.com')).toBe(
      'wss://game.example.com',
    );
  });
});
