import { randomInt } from 'node:crypto';

const TOKEN_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export const generateToken = (length = 6): string => {
  let token = '';
  for (let i = 0; i < length; i++) {
    token += TOKEN_CHARS[randomInt(TOKEN_CHARS.length)];
  }
  return token;
};
