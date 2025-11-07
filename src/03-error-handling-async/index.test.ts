// Uncomment the code below and write your tests
import {
  throwError,
  throwCustomError,
  resolveValue,
  MyAwesomeError,
  rejectCustomError,
} from './index';

const testValue = 'Do you like watching me? Huh?';

describe('resolveValue', () => {
  test('should resolve provided value', async () => {
    expect(await resolveValue(testValue)).toBe(testValue);
  });
});

describe('throwError', () => {
  test('should throw error with provided message', () => {
    expect(() => throwError(testValue)).toThrow(testValue);
  });

  test('should throw error with default message if message is not provided', () => {
    expect(() => throwError()).toThrow('Oops!');
  });
});

describe('throwCustomError', () => {
  test('should throw custom error', () => {
    expect(() => throwCustomError()).toThrow(new MyAwesomeError());
  });
});

describe('rejectCustomError', () => {
  test('should reject custom error', async () => {
    await expect(rejectCustomError()).rejects.toThrow(new MyAwesomeError());
  });
});
