const messagesContainer = document.getElementById('messages');
const chatForm = document.getElementById('chatForm');
const promptInput = document.getElementById('promptInput');
const sendButton = document.getElementById('sendButton');
const systemInput = document.getElementById('systemInput');
const modelSelect = document.getElementById('modelSelect');

function addMessage(content, role) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const p = document.createElement('p');
    p.textContent = content;
    
    contentDiv.appendChild(p);
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    return messageDiv;
}

function addLoadingMessage() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message assistant';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const p = document.createElement('p');
    p.className = 'loading';
    p.textContent = 'Thinking';
    
    contentDiv.appendChild(p);
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    return { messageDiv, p };
}

function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    
    // Handle multi-line error messages (preserve line breaks)
    const messageText = message.split('\n').map(line => {
        const p = document.createElement('p');
        p.textContent = line || '\u00A0'; // Non-breaking space for empty lines
        return p;
    });
    
    const errorLabel = document.createElement('p');
    errorLabel.textContent = 'Error:';
    errorLabel.style.fontWeight = 'bold';
    errorLabel.style.marginBottom = '8px';
    
    errorDiv.appendChild(errorLabel);
    messageText.forEach(p => errorDiv.appendChild(p));
    
    messagesContainer.appendChild(errorDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Remove error after 10 seconds (longer for helpful messages)
    setTimeout(() => {
        errorDiv.remove();
    }, 10000);
}

chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const prompt = promptInput.value.trim();
    if (!prompt) return;
    
    // Add user message
    addMessage(prompt, 'user');
    
    // Clear input
    promptInput.value = '';
    
    // Disable button
    sendButton.disabled = true;
    sendButton.querySelector('span').textContent = 'Sending...';
    
    // Add loading message
    const { messageDiv, p: loadingP } = addLoadingMessage();
    
    try {
        const system = systemInput.value.trim();
        const model = modelSelect.value;
        
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                prompt,
                system: system || undefined,
                model
            })
        });
        
        const data = await response.json();
        
        // Remove loading message
        messageDiv.remove();
        
        if (!response.ok) {
            throw new Error(data.error || 'Failed to get response');
        }
        
        // Add assistant response
        addMessage(data.response, 'assistant');
        
    } catch (error) {
        // Remove loading message
        messageDiv.remove();
        
        console.error('Error:', error);
        showError(error.message || 'Something went wrong. Please try again.');
    } finally {
        // Re-enable button
        sendButton.disabled = false;
        sendButton.querySelector('span').textContent = 'Send';
        promptInput.focus();
    }
});

// Allow Enter to submit (but Shift+Enter for new line)
promptInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        chatForm.dispatchEvent(new Event('submit'));
    }
});

// Focus input on load
promptInput.focus();

