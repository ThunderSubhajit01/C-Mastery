
'use client';

import React, { useState, useTransition, useRef, useEffect } from 'react';
import { practiceChat, type PracticeChatInput } from '@/ai/flows/practice-chat-flow';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Bot, UserCircle, Loader2, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
// For chatHistory schema: Array<{role: 'user' | 'model', parts: Array<{text?: string}>}>

interface DisplayMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}

interface PracticeChatbotProps {
  currentCode?: string;
}

export function PracticeChatbot({ currentCode }: PracticeChatbotProps) {
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;

    const newUserMessage: DisplayMessage = {
      id: Date.now().toString() + 'user',
      sender: 'user',
      text: userInput,
    };
    setMessages((prev) => [...prev, newUserMessage]);
    const currentInput = userInput; // Capture before clearing
    setUserInput('');
    setError(null);

    // Prepare chat history for the flow (excluding the current user message)
    const historyForFlow: PracticeChatInput['chatHistory'] = messages
      .map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }],
      }));

    startTransition(async () => {
      try {
        const result = await practiceChat({
          userInput: currentInput,
          currentCode: currentCode,
          chatHistory: historyForFlow,
        });
        
        const aiResponse: DisplayMessage = {
          id: Date.now().toString() + 'ai',
          sender: 'ai',
          text: result.aiResponse,
        };
        setMessages((prev) => [...prev, aiResponse]);
      } catch (err) {
        console.error("AI Chat Error:", err);
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred with the AI chat.";
        setError(errorMessage);
        toast({
          title: "Chat Error",
          description: "Could not get a response from the AI. Please try again.",
          variant: "destructive",
        });
         const aiErrorResponse: DisplayMessage = {
          id: Date.now().toString() + 'ai_error',
          sender: 'ai',
          text: `Sorry, I encountered an error: ${errorMessage}`,
        };
        setMessages((prev) => [...prev, aiErrorResponse]);
      }
    });
  };

  return (
    <Card className="shadow-lg rounded-xl flex flex-col h-[calc(100vh-460px)] min-h-[300px]">
      <CardHeader>
        <CardTitle className="flex items-center text-xl">
          <Bot className="mr-2 h-5 w-5 text-primary" /> AI Tutor Chat
        </CardTitle>
        <CardDescription>Ask questions about C, get your code explained, or ask for corrections.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow overflow-hidden p-0">
        <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${
                  msg.sender === 'user' ? 'justify-end' : ''
                }`}
              >
                {msg.sender === 'ai' && <Bot className="h-6 w-6 shrink-0 text-primary" />}
                <div
                  className={`max-w-[75%] rounded-lg p-3 text-sm ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  {msg.text.split(/(\`\`\`c[^\`]*\`\`\`|\`[^\`]+\`)/g).map((part, index) => {
                    if (part.startsWith('```c') && part.endsWith('```')) {
                      return <pre key={index} className="bg-background/50 dark:bg-background/80 p-2 rounded-md my-1 overflow-x-auto text-xs font-mono whitespace-pre-wrap"><code className="text-muted-foreground dark:text-foreground/80">{part.slice(4, -3).trim()}</code></pre>;
                    } else if (part.startsWith('`') && part.endsWith('`')) {
                       return <code key={index} className="bg-background/50 dark:bg-background/80 px-1 py-0.5 rounded text-xs font-mono text-accent">{part.slice(1,-1)}</code>
                    }
                    // Preserve line breaks for regular text parts
                    return part.split('\n').map((line, lineIdx, arr) => (
                      <React.Fragment key={`${index}-${lineIdx}`}>
                        {line}
                        {lineIdx < arr.length - 1 && <br />}
                      </React.Fragment>
                    ));
                  })}
                </div>
                {msg.sender === 'user' && <UserCircle className="h-6 w-6 shrink-0 text-muted-foreground" />}
              </div>
            ))}
            {isPending && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Bot className="h-6 w-6 shrink-0 text-primary animate-pulse" />
                <span className="text-sm italic">AI is typing...</span>
              </div>
            )}
            {error && !isPending && ( // Only show error if not pending a new response
               <div className="flex items-center gap-2 text-destructive p-2 border border-destructive/50 rounded-md">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <span className="text-sm">{error}</span>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="border-t p-4">
        <div className="flex w-full items-center space-x-2">
          <Input
            type="text"
            placeholder="Ask about C or your code..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !isPending && handleSendMessage()}
            disabled={isPending}
            aria-label="Chat input"
          />
          <Button onClick={handleSendMessage} disabled={isPending || !userInput.trim()} size="icon">
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            <span className="sr-only">Send message</span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
