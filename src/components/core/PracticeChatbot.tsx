
'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import { practiceChat, type PracticeChatInput, type PracticeChatOutput } from '@/ai/flows/practice-chat-flow';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Bot, UserCircle, Loader2, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Message } from 'genkit'; // For chat history

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  role?: 'user' | 'model'; // For Genkit history
  parts?: { text: string }[]; // For Genkit history
}

interface PracticeChatbotProps {
  currentCode?: string;
}

export function PracticeChatbot({ currentCode }: PracticeChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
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

    const newUserMessage: ChatMessage = {
      id: Date.now().toString() + 'user',
      sender: 'user',
      text: userInput,
      role: 'user',
      parts: [{ text: userInput }],
    };
    setMessages((prev) => [...prev, newUserMessage]);
    setUserInput('');
    setError(null);

    startTransition(async () => {
      try {
        const chatHistoryForGenkit: Message[] = messages.map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          content: [{text: msg.text}],
        }));
        // Add the new user message to the history for the current call
        chatHistoryForGenkit.push({
            role: 'user',
            content: [{text: newUserMessage.text}]
        });

        const result = await practiceChat({
          userInput: newUserMessage.text,
          currentCode: currentCode,
          chatHistory: chatHistoryForGenkit,
        });
        
        const aiResponse: ChatMessage = {
          id: Date.now().toString() + 'ai',
          sender: 'ai',
          text: result.aiResponse,
          role: 'model',
          parts: [{text: result.aiResponse}],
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
         const aiErrorResponse: ChatMessage = {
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
        <CardDescription>Ask questions about C or your current code.</CardDescription>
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
                  {/* Basic markdown rendering for code blocks */}
                  {msg.text.split(/(\`\`\`c[^\`]+\`\`\`|\`[^\`]+\`)/g).map((part, index) => {
                    if (part.startsWith('```c') && part.endsWith('```')) {
                      return <pre key={index} className="bg-background/50 dark:bg-background/80 p-2 rounded-md my-1 overflow-x-auto text-xs font-mono"><code className="text-muted-foreground dark:text-foreground/80">{part.slice(4, -3)}</code></pre>;
                    } else if (part.startsWith('`') && part.endsWith('`')) {
                       return <code key={index} className="bg-background/50 dark:bg-background/80 px-1 py-0.5 rounded text-xs font-mono text-muted-foreground dark:text-foreground/80">{part.slice(1,-1)}</code>
                    }
                    return part.split('\n').map((line, lineIdx) => <span key={`${index}-${lineIdx}`}>{line}{lineIdx < part.split('\n').length -1 && <br/>}</span>);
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
            {error && (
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
