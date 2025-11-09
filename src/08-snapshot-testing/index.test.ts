import { generateLinkedList } from './index';

describe('generateLinkedList', () => {
  const array = [6, 7, 69, 1337];

  const list = {
    value: 6,
    next: {
      value: 7,
      next: {
        value: 69,
        next: {
          value: 1337,
          next: {
            value: null,
            next: null,
          },
        },
      },
    },
  };

  test('should generate linked list from values 1', () => {
    expect(generateLinkedList(array)).toStrictEqual(list);
  });

  test('should generate linked list from values 2', () => {
    expect(generateLinkedList(array)).toMatchSnapshot();
  });
});
