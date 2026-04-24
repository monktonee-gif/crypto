const chatEl = document.getElementById('chat');
const formEl = document.getElementById('chat-form');
const promptEl = document.getElementById('prompt');

const messages = [
  {
    role: 'system',
    content:
      'You are a helpful AI assistant in a custom ChatGPT-style web app. Answer clearly and directly.'
  }
];

function renderMessage(role, content) {
  const div = document.createElement('div');
  div.className = `message ${role}`;
  div.textContent = `${role === 'user' ? 'You' : 'Assistant'}: ${content}`;
  chatEl.appendChild(div);
  chatEl.scrollTop = chatEl.scrollHeight;
}

formEl.addEventListener('submit', async (event) => {
  event.preventDefault();

  const userText = promptEl.value.trim();
  if (!userText) return;

  promptEl.value = '';
  renderMessage('user', userText);

  messages.push({ role: 'user', content: userText });

  const submitButton = formEl.querySelector('button');
  submitButton.disabled = true;

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Request failed.');
    }

    messages.push({ role: 'assistant', content: data.text });
    renderMessage('assistant', data.text);
  } catch (error) {
    renderMessage('assistant', `Error: ${error.message}`);
  } finally {
    submitButton.disabled = false;
    promptEl.focus();
  }
});
