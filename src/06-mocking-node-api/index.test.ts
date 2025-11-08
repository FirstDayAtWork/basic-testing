import {
  doStuffByTimeout,
  doStuffByInterval,
  readFileAsynchronously,
} from './index';
import path from 'node:path';
import fs from 'node:fs';
import fsPromises from 'node:fs/promises';

describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  const time = 1337;

  test('should set timeout with provided callback and timeout', () => {
    const callback = jest.fn();
    jest.spyOn(global, 'setTimeout');
    doStuffByTimeout(callback, time);

    expect(setTimeout).toHaveBeenCalledTimes(1);
    expect(setTimeout).toHaveBeenLastCalledWith(callback, time);
  });

  test('should call callback only after timeout', () => {
    const callback = jest.fn();
    jest.spyOn(global, 'setTimeout');
    doStuffByTimeout(callback, time);

    expect(callback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(time);
    expect(callback).toHaveBeenCalledTimes(1);
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  const time = 1337;

  test('should set interval with provided callback and timeout', () => {
    const callback = jest.fn();
    jest.spyOn(global, 'setInterval');
    doStuffByInterval(callback, time);

    expect(setInterval).toHaveBeenCalledTimes(1);
    expect(setInterval).toHaveBeenLastCalledWith(callback, time);
  });

  test('should call callback multiple times after multiple intervals', () => {
    const callback = jest.fn();
    jest.spyOn(global, 'setInterval');
    doStuffByInterval(callback, time);

    expect(callback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(time);
    expect(callback).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(time);
    expect(callback).toHaveBeenCalledTimes(2);
  });
});

describe('readFileAsynchronously', () => {
  const pathStr = '/cock/balls.d';
  test('should call join with pathToFile', async () => {
    const spy = jest.spyOn(path, 'join');

    await readFileAsynchronously(pathStr);
    expect(spy).toHaveBeenLastCalledWith(expect.any(String), pathStr);
  });

  test('should return null if file does not exist', async () => {
    jest.spyOn(path, 'join');
    jest.spyOn(fs, 'existsSync').mockReturnValue(!!0);

    expect(await readFileAsynchronously(pathStr)).toBe(null);
  });

  test('should return file content if file exists', async () => {
    const content = 'some content';
    jest.spyOn(path, 'join');
    jest.spyOn(fs, 'existsSync').mockReturnValue(!0);
    jest.spyOn(fsPromises, 'readFile').mockResolvedValue(Buffer.from(content));

    expect(await readFileAsynchronously(pathStr)).toBe(content);
  });
});
