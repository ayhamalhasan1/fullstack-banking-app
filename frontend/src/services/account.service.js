import api from './api';

const getMyAccount = () => {
  return api.get('/account/my-account');
};

const deposit = (amount) => {
  return api.post('/transactions/deposit', { amount });
};

const withdraw = (amount) => {
  return api.post('/transactions/withdraw', { amount });
};

const transfer = (targetAccountNumber, amount) => {
  return api.post('/transactions/transfer', { targetAccountNumber, amount });
};

const getTransactionHistory = () => {
  return api.get('/transactions/history');
};

const accountService = {
  getMyAccount,
  deposit,
  withdraw,
  transfer,
  getTransactionHistory,
};

export default accountService;
