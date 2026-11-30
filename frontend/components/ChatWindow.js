import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

export default function ChatWindow({ messages, typing, chatbotName, onRate }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-3xl mx-auto w-full px-4 py-6 space-y-6">
        {messages.length === 0 && (
          <div className="mt-24">
            <h1
              className="text-5xl font-semibold bg-clip-text text-transparent pb-1"
              style={{ backgroundImage: "linear-gradient(90deg,#4285f4,#9b72cb,#d96570)" }}
            >
              Namaste!
            </h1>
            <p className="text-3xl font-medium text-gray-400 dark:text-gray-500 mt-2">
              Ask {chatbotName} questions about Health, Fitness and Diet.
            </p>
          </div>
        )}
        {messages.map((m) => (
          <MessageBubble key={m._id} message={m} onRate={onRate} />
        ))}
        {typing && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}