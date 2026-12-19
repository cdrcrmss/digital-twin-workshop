'use client';

import { useState, FormEvent, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Download, Trash2 } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: Date;
}

interface ParsedMessage extends Omit<Message, 'timestamp'> {
  timestamp?: string;
}

export function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load conversation history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('ai-chat-history');
    if (saved) {
      try {
        const parsed: ParsedMessage[] = JSON.parse(saved);
        setMessages(parsed.map((msg) => ({
          ...msg,
          timestamp: msg.timestamp ? new Date(msg.timestamp) : undefined,
        })));
      } catch (error) {
        console.error('Failed to load chat history:', error);
      }
    }
  }, []);

  // Save conversation history to localStorage whenever messages change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('ai-chat-history', JSON.stringify(messages));
    }
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const clearChat = () => {
    if (confirm('Are you sure you want to clear the conversation history?')) {
      setMessages([]);
      localStorage.removeItem('ai-chat-history');
    }
  };

  const exportChat = () => {
    const chatText = messages
      .map((msg) => {
        const time = msg.timestamp ? new Date(msg.timestamp).toLocaleString() : '';
        return `[${msg.role.toUpperCase()}] ${time}\n${msg.content}\n`;
      })
      .join('\n---\n\n');

    const blob = new Blob([chatText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cedric-ai-chat-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { 
      role: 'user', 
      content: userMessage,
      timestamp: new Date(),
    }]);
    setIsLoading(true);

    try {
      // Connect to the portfolio's API route
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          question: userMessage,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      
      // Check if we got an error response
      if (data.error || data.detail) {
        throw new Error(data.error || data.detail || 'Server returned an error');
      }
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: data.answer || 'Sorry, I couldn\'t generate a response.',
        timestamp: new Date(),
      }]);
    } catch (error) {
      console.error('Error:', error);
      
      // Provide specific, helpful error messages
      let errorMessage = "Sorry, I'm having trouble right now.";
      
      if (error instanceof TypeError && error.message.includes('fetch')) {
        errorMessage = "I'm having trouble connecting. Please check your internet connection and try again.";
      } else if (error instanceof Error) {
        if (error.message.includes('404') || error.message.includes('Not Found')) {
          errorMessage = "The AI service is temporarily unavailable. Please try again in a few moments.";
        } else if (error.message.includes('500')) {
          errorMessage = "I'm experiencing technical difficulties. Please try again shortly.";
        } else {
          errorMessage = "Something went wrong. Please try rephrasing your question.";
        }
      }
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: errorMessage,
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    'What are your main technical skills?',
    'Tell me about your recent projects',
    'What kind of role are you looking for?',
  ];

  return (
    <div className="chat">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="chat-toggle"
        aria-label="Toggle AI Chat"
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
        {!isOpen && <span className="chat-toggle-label">Ask my AI</span>}
      </button>

      {isOpen && (
        <div className="chat-window" role="dialog" aria-label="AI assistant">
          <div className="chat-header">
            <div className="chat-title">
              <span className="chat-avatar">CR</span>
              <div>
                <strong>Cedric&apos;s AI assistant</strong>
                <small>Answers based on my profile</small>
              </div>
            </div>
            <div className="chat-header-actions">
              {messages.length > 0 && (
                <>
                  <button type="button" className="icon-btn" onClick={exportChat} title="Export conversation" aria-label="Export conversation">
                    <Download size={15} />
                  </button>
                  <button type="button" className="icon-btn" onClick={clearChat} title="Clear conversation" aria-label="Clear conversation">
                    <Trash2 size={15} />
                  </button>
                </>
              )}
              <button type="button" className="icon-btn" onClick={() => setIsOpen(false)} aria-label="Close chat">
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="chat-messages">
            {messages.length === 0 ? (
              <div className="chat-empty">
                <p className="chat-empty-title">Hi! I&apos;m Cedric&apos;s AI assistant.</p>
                <p>Ask me about his skills, projects, or experience.</p>
                <div className="chat-suggestions">
                  {suggestions.map(suggestion => (
                    <button type="button" key={suggestion} onClick={() => setInput(suggestion)}>
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, i) => (
                <div key={i} className={`chat-message ${msg.role === 'user' ? 'from-user' : 'from-assistant'}`}>
                  <div className="chat-bubble">{msg.content}</div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="chat-message from-assistant">
                <div className="chat-bubble"><Loader2 size={16} className="spin" /></div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="chat-form">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question…"
              disabled={isLoading}
              aria-label="Your question"
            />
            <button type="submit" className="btn btn-solid btn-icon" disabled={isLoading || !input.trim()} aria-label="Send">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
