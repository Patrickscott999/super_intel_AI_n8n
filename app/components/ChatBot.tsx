"use client";
import { useState, useRef, useEffect, FormEvent } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
  structured?: {
    sentiment: "positive" | "neutral" | "negative";
    intent: string;
    confidence: number;
    suggested_actions: string[];
    metadata: {
      topic: string;
      complexity: "simple" | "moderate" | "complex";
      requires_followup: boolean;
    };
  };
}

export default function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showMetadata, setShowMetadata] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: "user",
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Build conversation history for context
      const conversationHistory = messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: input.trim(),
          conversationHistory,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to get response");
      }

      const { data } = await response.json();

      const assistantMessage: Message = {
        role: "assistant",
        content: data.response,
        structured: {
          sentiment: data.sentiment,
          intent: data.intent,
          confidence: data.confidence,
          suggested_actions: data.suggested_actions,
          metadata: data.metadata,
        },
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: any) {
      console.error("Chat error:", error);
      const errorMessage: Message = {
        role: "assistant",
        content: `Error: ${error.message || "Failed to get response. Please try again."}`,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "#10b981";
      case "negative":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case "simple":
        return "#10b981";
      case "moderate":
        return "#f59e0b";
      case "complex":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div>
          <h1 className="chat-title">Super Intelligent AI</h1>
          <p className="chat-subtitle">Powered by OpenAI with Structured Outputs</p>
        </div>
        <button
          onClick={() => setShowMetadata(!showMetadata)}
          className="metadata-toggle"
          aria-label="Toggle metadata display"
        >
          {showMetadata ? "Hide" : "Show"} Metadata
        </button>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="welcome-message">
            <h2>👋 Welcome!</h2>
            <p>I'm your super intelligent AI assistant. Ask me anything!</p>
            <div className="feature-list">
              <div className="feature-item">✨ Advanced reasoning capabilities</div>
              <div className="feature-item">🎯 Intent detection & sentiment analysis</div>
              <div className="feature-item">📊 Structured outputs with metadata</div>
              <div className="feature-item">💡 Smart action suggestions</div>
            </div>
          </div>
        )}

        {messages.map((message, index) => (
          <div key={index} className={`message message-${message.role}`}>
            <div className="message-avatar">
              {message.role === "user" ? "👤" : "🤖"}
            </div>
            <div className="message-content-wrapper">
              <div className="message-content">{message.content}</div>

              {message.structured && showMetadata && (
                <div className="message-metadata">
                  <div className="metadata-grid">
                    <div className="metadata-item">
                      <span className="metadata-label">Sentiment:</span>
                      <span
                        className="metadata-badge"
                        style={{ backgroundColor: getSentimentColor(message.structured.sentiment) }}
                      >
                        {message.structured.sentiment}
                      </span>
                    </div>
                    <div className="metadata-item">
                      <span className="metadata-label">Confidence:</span>
                      <span className="metadata-value">
                        {(message.structured.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="metadata-item">
                      <span className="metadata-label">Intent:</span>
                      <span className="metadata-value">{message.structured.intent}</span>
                    </div>
                    <div className="metadata-item">
                      <span className="metadata-label">Topic:</span>
                      <span className="metadata-value">{message.structured.metadata.topic}</span>
                    </div>
                    <div className="metadata-item">
                      <span className="metadata-label">Complexity:</span>
                      <span
                        className="metadata-badge"
                        style={{ backgroundColor: getComplexityColor(message.structured.metadata.complexity) }}
                      >
                        {message.structured.metadata.complexity}
                      </span>
                    </div>
                  </div>

                  {message.structured.suggested_actions.length > 0 && (
                    <div className="suggested-actions">
                      <div className="metadata-label">Suggested Actions:</div>
                      <ul>
                        {message.structured.suggested_actions.map((action, idx) => (
                          <li key={idx}>{action}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="message message-assistant">
            <div className="message-avatar">🤖</div>
            <div className="message-content-wrapper">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="chat-input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message here..."
          className="chat-input"
          disabled={isLoading}
          aria-label="Chat message input"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="chat-send-btn"
          aria-label="Send message"
        >
          {isLoading ? "⏳" : "📤"}
        </button>
      </form>
    </div>
  );
}
