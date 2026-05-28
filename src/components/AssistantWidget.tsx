import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bot,
  Loader2,
  MessageSquareText,
  Send,
  Sparkles,
  X,
} from 'lucide-react';

type ChatRole = 'user' | 'assistant';

interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
}

const WEBHOOK_URL =
  import.meta.env.VITE_N8N_CHAT_WEBHOOK_URL ||
  'https://ratsiferamanana.app.n8n.cloud/webhook/57781fdf-4bd9-4925-b03b-3a3478c008e5/chat';

const SESSION_KEY = 'todoflow_ai_session_id';

const QUICK_PROMPTS = [
  'Comment ajouter une tache ?',
  'Comment filtrer mes taches ?',
  'Comment modifier ou supprimer une tache ?',
];

const APP_CONTEXT =
  "Tu es un assistant d'aide pour l'application TodoFlow. Réponds en français, de façon claire et courte. Aide l'utilisateur à comprendre comment utiliser l'application, ajouter, filtrer, modifier, supprimer et terminer ses tâches. Si la question n'est pas liée à l'application, indique-le poliment et recentre la réponse.";

function getOrCreateSessionId() {
  const existing = localStorage.getItem(SESSION_KEY);
  if (existing) return existing;

  const created =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2);

  localStorage.setItem(SESSION_KEY, created);
  return created;
}

function readStringValue(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

function extractReply(payload: unknown): string | null {
  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    return trimmed || null;
  }

  if (!payload || typeof payload !== 'object') return null;

  const record = payload as Record<string, unknown>;
  const directKeys = [
    'answer',
    'response',
    'message',
    'output',
    'text',
    'content',
    'reply',
    'chatOutput',
  ];

  for (const key of directKeys) {
    const value = readStringValue(record[key]);
    if (value) return value;
  }

  const nestedKeys = ['data', 'result', 'body', 'json', 'payload'];
  for (const key of nestedKeys) {
    const nested = extractReply(record[key]);
    if (nested) return nested;
  }

  const messages = record.messages;
  if (Array.isArray(messages)) {
    for (let index = messages.length - 1; index >= 0; index -= 1) {
      const message = messages[index];
      if (!message || typeof message !== 'object') continue;

      const item = message as Record<string, unknown>;
      if (item.role === 'assistant') {
        const reply = extractReply(item);
        if (reply) return reply;
      }
    }
  }

  return null;
}

async function parseResponse(response: Response): Promise<unknown> {
  const contentType = response.headers.get('content-type') || '';
  const raw = await response.text();

  if (contentType.includes('application/json')) {
    try {
      return JSON.parse(raw);
    } catch {
      return raw;
    }
  }

  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

export const AssistantWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Bonjour, je suis l'assistant TodoFlow. Posez-moi une question sur l'application et je vous guiderai.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messageEndRef = useRef<HTMLDivElement | null>(null);
  const [sessionId] = useState(() => getOrCreateSessionId());

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isOpen]);

  const canSend = useMemo(
    () => input.trim().length > 0 && !isSending && WEBHOOK_URL.length > 0,
    [input, isSending],
  );

  const pushMessage = (role: ChatRole, content: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: Math.random().toString(36).slice(2),
        role,
        content,
      },
    ]);
  };

  const sendMessage = async (rawMessage: string) => {
    const message = rawMessage.trim();
    if (!message || isSending) return;

    setError(null);
    const history = [
      ...messages,
      {
        id: 'pending-user',
        role: 'user' as const,
        content: message,
      },
    ];

    pushMessage('user', message);
    setInput('');
    setIsSending(true);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain, */*',
        },
        body: JSON.stringify({
          message,
          input: message,
          chatInput: message,
          sessionId,
          conversationId: sessionId,
          app: 'todoflow',
          appContext: APP_CONTEXT,
          history: history.slice(-8).map((item) => ({
            role: item.role,
            content: item.content,
          })),
        }),
      });

      const payload = await parseResponse(response);
      const reply = extractReply(payload);

      if (!response.ok) {
        throw new Error(
          reply || `Le webhook a répondu avec le statut ${response.status}.`,
        );
      }

      pushMessage(
        'assistant',
        reply ||
          "J'ai bien reçu votre message, mais le workflow n8n n'a pas renvoyé de texte exploitable.",
      );
    } catch (err) {
      const fallback =
        err instanceof Error
          ? err.message
          : "Une erreur est survenue lors de la connexion au webhook.";
      setError(fallback);
      pushMessage(
        'assistant',
        "Je n'arrive pas à joindre le workflow pour le moment. Vérifiez l'URL du webhook, le CORS n8n, et le format de réponse attendu.",
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="assistant-widget">
      {isOpen ? (
        <section className="assistant-panel glass-card" aria-label="Assistant IA TodoFlow">
          <header className="assistant-header">
            <div className="assistant-header-title">
              <div className="assistant-avatar">
                <Bot size={18} />
              </div>
              <div>
                <h2>Assistant IA</h2>
                <p>Propulsé par n8n + Gemini</p>
              </div>
            </div>

            <button
              type="button"
              className="assistant-icon-button"
              onClick={() => setIsOpen(false)}
              aria-label="Fermer l'assistant"
              title="Fermer"
            >
              <X size={18} />
            </button>
          </header>

          <div className="assistant-body">
            <div className="assistant-suggestions" aria-label="Suggestions de questions">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="assistant-suggestion"
                  onClick={() => void sendMessage(prompt)}
                  disabled={isSending}
                >
                  <Sparkles size={14} />
                  <span>{prompt}</span>
                </button>
              ))}
            </div>

            <div className="assistant-messages" role="log" aria-live="polite">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`assistant-message assistant-message-${message.role}`}
                >
                  <MessageSquareText size={14} className="assistant-message-icon" />
                  <p>{message.content}</p>
                </div>
              ))}
              <div ref={messageEndRef} />
            </div>
          </div>

          <form className="assistant-form" onSubmit={handleSubmit}>
            <div className="assistant-input-row">
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Posez votre question..."
                aria-label="Votre message"
                disabled={isSending}
              />
              <button
                type="submit"
                className="assistant-send-button"
                disabled={!canSend}
                aria-label="Envoyer le message"
              >
                {isSending ? <Loader2 size={18} className="assistant-spin" /> : <Send size={18} />}
              </button>
            </div>

            {error && <p className="assistant-error">{error}</p>}
          </form>
        </section>
      ) : (
        <button
          type="button"
          className="assistant-launcher"
          onClick={() => setIsOpen(true)}
          aria-label="Ouvrir l'assistant IA"
          title="Assistant IA"
        >
          <Bot size={20} />
          <span>Assistant IA</span>
        </button>
      )}
    </div>
  );
};
