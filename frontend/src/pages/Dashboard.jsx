import { useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from '../context/AuthContext';
import accountService from '../services/account.service';

const Dashboard = () => {
  const { currentUser, logout } = useContext(AuthContext);
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  
  // Forms state
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [transferTarget, setTransferTarget] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const accRes = await accountService.getMyAccount();
      setAccount(accRes.data);
      const txRes = await accountService.getTransactionHistory();
      setTransactions(txRes.data);
    } catch (err) {
      setError('Failed to load account data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const clearMessages = () => {
    setMessage('');
    setError('');
  };

  const handleDeposit = async (e) => {
    e.preventDefault();
    clearMessages();
    try {
      await accountService.deposit(depositAmount);
      setMessage('Deposit successful!');
      setDepositAmount('');
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Deposit failed');
    }
  };

  const handleWithdraw = async (e) => {
    e.preventDefault();
    clearMessages();
    try {
      await accountService.withdraw(withdrawAmount);
      setMessage('Withdrawal successful!');
      setWithdrawAmount('');
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Withdrawal failed');
    }
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    clearMessages();
    try {
      await accountService.transfer(transferTarget, transferAmount);
      setMessage('Transfer successful!');
      setTransferTarget('');
      setTransferAmount('');
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Transfer failed');
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return <div className="auth-container">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: '700' }}>Welcome, {currentUser.username}</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your finances</p>
        </div>
        <button onClick={logout} className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>
          Sign Out
        </button>
      </header>
      
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="dashboard-grid">
        <div className="glass-card balance-card">
          <div className="balance-label">Total Balance</div>
          <div className="balance-amount">${account?.balance?.toFixed(2) || '0.00'}</div>
          <div>Account Number: <strong>{account?.accountNumber}</strong></div>
        </div>
      </div>

      <div className="dashboard-grid" style={{ marginTop: '2rem' }}>
        {/* Actions Column */}
        <div>
          <div className="glass-card action-card">
            <h3 className="action-card-title">Deposit Funds</h3>
            <form onSubmit={handleDeposit} style={{ display: 'flex', gap: '1rem' }}>
              <input 
                type="number" 
                step="0.01" 
                min="0.01"
                className="form-input" 
                placeholder="Amount" 
                value={depositAmount} 
                onChange={e => setDepositAmount(e.target.value)} 
                required 
              />
              <button type="submit" className="btn btn-primary">Deposit</button>
            </form>
          </div>

          <div className="glass-card action-card">
            <h3 className="action-card-title">Withdraw Funds</h3>
            <form onSubmit={handleWithdraw} style={{ display: 'flex', gap: '1rem' }}>
              <input 
                type="number" 
                step="0.01" 
                min="0.01"
                className="form-input" 
                placeholder="Amount" 
                value={withdrawAmount} 
                onChange={e => setWithdrawAmount(e.target.value)} 
                required 
              />
              <button type="submit" className="btn btn-danger">Withdraw</button>
            </form>
          </div>

          <div className="glass-card action-card">
            <h3 className="action-card-title">Transfer Funds</h3>
            <form onSubmit={handleTransfer} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Target Account Number" 
                value={transferTarget} 
                onChange={e => setTransferTarget(e.target.value)} 
                required 
              />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input 
                  type="number" 
                  step="0.01" 
                  min="0.01"
                  className="form-input" 
                  placeholder="Amount" 
                  value={transferAmount} 
                  onChange={e => setTransferAmount(e.target.value)} 
                  required 
                />
                <button type="submit" className="btn btn-primary">Send</button>
              </div>
            </form>
          </div>
        </div>

        {/* Transactions Column */}
        <div>
          <div className="glass-card transactions-card">
            <h3 className="action-card-title">Recent Transactions</h3>
            {transactions.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No transactions yet.</p>
            ) : (
              <div className="transaction-list">
                {transactions.map(tx => (
                  <div key={tx.id} className="transaction-item">
                    <div className="tx-info">
                      <span className="tx-type">{tx.type.replace('_', ' ')}</span>
                      <span className="tx-date">{formatDate(tx.timestamp)}</span>
                      {tx.targetAccountNumber && (
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {tx.type === 'TRANSFER_OUT' ? 'To: ' : 'From: '} {tx.targetAccountNumber}
                        </span>
                      )}
                    </div>
                    <div className={`tx-amount ${(tx.type === 'DEPOSIT' || tx.type === 'TRANSFER_IN') ? 'tx-positive' : 'tx-negative'}`}>
                      {(tx.type === 'DEPOSIT' || tx.type === 'TRANSFER_IN') ? '+' : '-'}${tx.amount.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
