import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: jest.fn((...args: unknown[]) => args[+false]),
}));

describe('throttledGetDataFromApi', () => {
  const path = '/cock/balls';
  const data = 'some data';

  beforeEach(() => {
    (axios.create as jest.Mock).mockReturnValue({
      get: jest.fn().mockResolvedValue({ data }),
    });
  });

  test('should create instance with provided base url', async () => {
    await throttledGetDataFromApi(path);

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    await throttledGetDataFromApi(path);

    expect(axios.create().get).toHaveBeenCalledWith(path);
  });

  test('should return response data', async () => {
    expect(await throttledGetDataFromApi(path)).toBe(data);
  });
});
