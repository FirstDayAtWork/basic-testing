import {
  getBankAccount,
  BankAccount,
  InsufficientFundsError,
  TransferFailedError,
  SynchronizationFailedError,
} from './index';

describe('BankAccount', () => {
  const money = 1337;
  const account = getBankAccount(money);

  const secondMoney = 300;
  const secondAccount = getBankAccount(secondMoney);

  const mockMoney = 69;

  test('should create account with initial balance', () => {
    expect(account).toBeInstanceOf(BankAccount);
    expect(account.getBalance()).toBe(money);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    expect(() => account.withdraw(2000)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring more than balance', () => {
    expect(() => account.transfer(2000, secondAccount)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring to the same account', () => {
    expect(() => account.transfer(2000, account)).toThrow(TransferFailedError);
  });

  test('should deposit money', () => {
    account.deposit(200);
    expect(account.getBalance()).toBe(1537);
  });

  test('should withdraw money', () => {
    account.withdraw(200);
    expect(account.getBalance()).toBe(1337);
  });

  test('should transfer money', () => {
    account.transfer(337, secondAccount);
    expect(account.getBalance()).toBe(1000);
    expect(secondAccount.getBalance()).toBe(637);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    jest.spyOn(account, 'fetchBalance').mockResolvedValueOnce(mockMoney);
    expect(typeof (await account.fetchBalance())).toBe('number');
  });

  test('should set new balance if fetchBalance returned number', async () => {
    jest.spyOn(account, 'fetchBalance').mockResolvedValueOnce(mockMoney);
    await account.synchronizeBalance();
    expect(account.getBalance()).toBe(mockMoney);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    jest.spyOn(account, 'fetchBalance').mockResolvedValueOnce(null);

    await expect(account.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
  });
});
