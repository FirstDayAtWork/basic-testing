// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },

  { a: 2, b: 1, action: Action.Subtract, expected: 1 },
  { a: 1, b: 1, action: Action.Subtract, expected: 0 },
  { a: 100, b: 31, action: Action.Subtract, expected: 69 },

  { a: 2, b: 2, action: Action.Multiply, expected: 4 },
  { a: 5, b: 4, action: Action.Multiply, expected: 20 },
  { a: 3, b: 23, action: Action.Multiply, expected: 69 },

  { a: 4, b: 2, action: Action.Divide, expected: 2 },
  { a: 15, b: 5, action: Action.Divide, expected: 3 },
  { a: 69, b: 1, action: Action.Divide, expected: 69 },

  { a: 3, b: 3, action: Action.Exponentiate, expected: 27 },
  { a: 2, b: 5, action: Action.Exponentiate, expected: 32 },
  { a: 69, b: 2, action: Action.Exponentiate, expected: 4761 },

  { a: 69, b: 2, action: 'wrong action', expected: null },
  { a: 'cock', b: 'balls', action: Action.Add, expected: null },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'should do basic math operations',
    ({ a, b, action, expected }) => {
      const input = {
        a,
        b,
        action,
      };
      expect(simpleCalculator(input)).toBe(expected);
    },
  );
});
