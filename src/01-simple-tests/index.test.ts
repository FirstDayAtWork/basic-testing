// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    const input = {
      a: 45,
      b: 24,
      action: Action.Add,
    };

    expect(simpleCalculator(input)).toBe(69);
  });

  test('should subtract two numbers', () => {
    const input = {
      a: 100,
      b: 31,
      action: Action.Subtract,
    };

    expect(simpleCalculator(input)).toBe(69);
  });

  test('should multiply two numbers', () => {
    const input = {
      a: 3,
      b: 23,
      action: Action.Multiply,
    };

    expect(simpleCalculator(input)).toBe(69);
  });

  test('should divide two numbers', () => {
    const input = {
      a: 15,
      b: 5,
      action: Action.Divide,
    };

    expect(simpleCalculator(input)).toBe(3);
  });

  test('should exponentiate two numbers', () => {
    const input = {
      a: 3,
      b: 3,
      action: Action.Exponentiate,
    };

    expect(simpleCalculator(input)).toBe(27);
  });

  test('should return null for invalid action', () => {
    const input = {
      a: 3,
      b: 23,
      action: 'wrong action',
    };

    expect(simpleCalculator(input)).toBe(null);
  });

  test('should return null for invalid arguments', () => {
    const input = {
      a: 'vot bi na raboty ustroitsya',
      b: 'soglasen',
      action: Action.Add,
    };

    expect(simpleCalculator(input)).toBe(null);
  });
});
