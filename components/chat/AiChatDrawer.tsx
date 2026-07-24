'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, Send, Sparkles, Bot, User, BookOpen, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

interface AiChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  coverImage?: string;
  type?: 'book' | 'author';
}

const suggestedQuestionsMap: Record<string, string[]> = {
  book: [
    "What are the main key takeaways of this book?",
    "Can you summarize Chapter 1 for me?",
    "What is the central theme of this story?",
    "Give me 3 practical actionable lessons.",
  ],
  author: [
    "What inspired you to write your bestselling work?",
    "What advice do you have for aspiring authors?",
    "Which of your books should I read first?",
  ],
};

export function AiChatDrawer({
  isOpen,
  onClose,
  title,
  subtitle = "AI Book Companion",
  coverImage,
  type = "book",
}: AiChatDrawerProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial welcome message
      const initialMsg: Message = {
        id: "welcome",
        sender: "ai",
        text: `Hello! I am your AI assistant for "${title}". Ask me anything about its themes, chapters, summary, or core insights!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages([initialMsg]);
    }
  }, [isOpen, title, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    // Simulate AI response after a realistic delay
    setTimeout(() => {
      let aiResponseText = `Here is a key insight regarding "${text}": In "${title}", the central focus revolves around practical understanding, emotional depth, and actionable wisdom. Key themes emphasize continuous growth and deep reflection.`;
      
      if (text.toLowerCase().includes("takeaways") || text.toLowerCase().includes("summary")) {
        aiResponseText = `Here are the top 3 takeaways from "${title}":\n\n1. **Small consistent actions compound over time** to produce extraordinary results.\n2. **Environment shapes outcomes**: Design your surroundings to support your goals effortlessly.\n3. **Identity-based habits**: Focus on who you wish to become, not just what you want to achieve.`;
      } else if (text.toLowerCase().includes("chapter")) {
        aiResponseText = `Chapter 1 sets the foundational premise of "${title}". It establishes the core framework, introducing the reader to the psychological mechanisms and real-world examples that drive the narrative.`;
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1100);
  };

  const suggestedQuestions = suggestedQuestionsMap[type] || suggestedQuestionsMap.book;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs animate-fade-in">
      {/* Backdrop click to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Slide-in drawer container */}
      <div className="w-full max-w-lg bg-surface-card border-l border-border-subtle h-full flex flex-col shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="p-4 border-b border-border-subtle flex items-center justify-between bg-surface-hero/50">
          <div className="flex items-center gap-3 min-w-0">
            {coverImage ? (
              <div className="relative w-10 h-14 rounded overflow-hidden flex-shrink-0 shadow-xs">
                <Image src={coverImage} alt={title} fill className="object-cover" unoptimized />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-full bg-logo-blue/10 flex items-center justify-center text-logo-blue flex-shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
            )}
            <div className="flex flex-col min-w-0">
              <h2 className="font-bold text-text-primary text-base truncate">{title}</h2>
              <p className="text-text-muted text-xs flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-purple-600 inline" /> {subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close chat"
            className="p-2 rounded-full hover:bg-surface-hero transition-colors text-text-muted hover:text-text-primary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex gap-3 max-w-[85%]",
                msg.sender === "user" ? "self-end flex-row-reverse" : "self-start"
              )}
            >
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold",
                  msg.sender === "user"
                    ? "bg-btn-primary text-white"
                    : "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
                )}
              >
                {msg.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={cn(
                  "flex flex-col gap-1 p-3.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-2xs",
                  msg.sender === "user"
                    ? "bg-logo-blue text-white rounded-tr-none"
                    : "bg-surface-hero text-text-primary border border-border-subtle/60 rounded-tl-none"
                )}
              >
                <p>{msg.text}</p>
                <span className="text-[10px] opacity-70 self-end mt-1">{msg.timestamp}</span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 max-w-[85%] self-start items-center">
              <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xs">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-surface-hero p-3.5 rounded-2xl border border-border-subtle flex items-center gap-1.5 text-text-muted text-xs">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-purple-600" />
                AI is thinking...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Questions */}
        <div className="px-4 py-2 border-t border-border-subtle/50 flex gap-2 overflow-x-auto scrollbar-hide bg-surface-hero/30">
          {suggestedQuestions.map((q) => (
            <button
              key={q}
              onClick={() => handleSend(q)}
              className="text-xs bg-white dark:bg-slate-800 border border-border-subtle px-3 py-1.5 rounded-full text-text-muted hover:text-text-primary hover:border-logo-blue flex-shrink-0 transition-all cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 border-t border-border-subtle flex items-center gap-2 bg-surface-card"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask AI about ${title}...`}
            className="flex-1 px-4 py-2.5 rounded-full text-sm bg-surface-hero border border-border-subtle text-text-primary outline-none focus:border-logo-blue"
          />
          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={!input.trim() || isTyping}
            className="rounded-full w-10 h-10 p-0 flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
