import { mockOne, mockTwo, mockThree, unmockedFunction } from './index';

jest.mock('./index', () => {
  const originalModule =
    jest.requireActual<typeof import('./index')>('./index');

  return {
    ...originalModule,
    mockOne: jest.fn(),
    mockTwo: jest.fn(),
    mockThree: jest.fn(),
  };
});

describe('partial mocking', () => {
  afterAll(() => {
    jest.unmock('./index');
  });

  test('mockOne, mockTwo, mockThree should not log into console', () => {
    const arr = [mockOne, mockTwo, mockThree];
    const mock = jest.spyOn(console, 'log');

    arr.forEach((item) => item());

    expect(mock).not.toHaveBeenCalled();
  });

  test('unmockedFunction should log into console', () => {
    const mock = jest.spyOn(console, 'log');
    unmockedFunction();
    expect(mock).toHaveBeenCalled();
  });
});
