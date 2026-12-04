import { useState } from "react";

export default function ChatInput({ onSend, disabled, topic }) {
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim() || disabled || !topic) return;
    onSend(text.trim());
    setText("");
  };

  return (
    <form onSubmit={submit} className="max-w-3xl mx-auto w-full px-4 pb-6">
      <div className="flex items-center gap-2 bg-[#f0f4f9] dark:bg-[#1e1f20] rounded-full pl-6 pr-2 py-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={!topic}
          placeholder={topic ? topic.placeholder : "Choose a topic above to start chatting..."}
          className="flex-1 bg-transparent outline-none text-gray-800 dark:text-white placeholder-gray-500 disabled:cursor-not-allowed"
        />
        <button
          disabled={disabled || !topic || !text.trim()}
          className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center disabled:opacity-40 hover:bg-blue-700"
          title="Send"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 11l18-8-8 18-2-8-8-2z" />
          </svg>
        </button>
      </div>
      {topic && <p className="text-center text-xs text-gray-500 mt-2">{topic.disclaimer}</p>}
    </form>
  );
}