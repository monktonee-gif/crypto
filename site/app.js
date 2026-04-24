const connectBtn = document.getElementById('connectBtn');
const walletStatus = document.getElementById('walletStatus');
const yearEl = document.getElementById('year');

yearEl.textContent = new Date().getFullYear();

connectBtn.addEventListener('click', async () => {
  if (!window.ethereum) {
    walletStatus.textContent = 'MetaMask not detected. Install MetaMask to connect.';
    return;
  }

  try {
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    const [account] = accounts;
    walletStatus.textContent = `Connected: ${account}`;
  } catch (err) {
    walletStatus.textContent = 'Connection request was rejected.';
  }
});
