import { useState } from "react";

export default function MessageBubble({ message, onRate }) {
  const isUser = message.role === "user";
  const [showFeedback, setShowFeedback] = useState(false);
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] bg-[#f0f4f9] dark:bg-[#282a2c] text-gray-800 dark:text-gray-100 rounded-3xl px-5 py-3 whitespace-pre-wrap">
          {message.content}
        </div>
      </div>
    );
  }

  const rate = (star) => {
    onRate(message._id, star);
    setShowFeedback(true);
    setSent(false);
  };

  const submitFeedback = () => {
    if (!text.trim()) return;
    onRate(message._id, message.rating, text.trim());
    setSent(true);
    setShowFeedback(false);
    setText("");
  };

  return (
    <div className="flex gap-3">
      <span
        className="w-8 h-8 shrink-0 rounded-full text-white flex items-center justify-center text-sm"
        style={{ backgroundImage: "linear-gradient(135deg,#4285f4,#9b72cb,#d96570)" }}
      >
        ✦
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-gray-800 dark:text-gray-100 whitespace-pre-wrap leading-7">
          {message.content}
        </div>

        {!message.temp && (
          <div className="mt-2">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => rate(star)}
                  className={`text-lg ${
                    star <= (message.rating || 0)
                      ? "text-yellow-500"
                      : "text-gray-400 dark:text-gray-500"
                  }`}
                  title={`Rate ${star}`}
                >
                  ★
                </button>
              ))}
              {sent && <span className="ml-2 text-xs text-green-600">Feedback received, Thank You!</span>}
            </div>

            {showFeedback && (
              <div className="flex gap-2 mt-2 max-w-md">
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="How did you like the answer? Write Something."
                  maxLength={500}
                  className="flex-1 rounded-full px-4 py-1.5 text-sm bg-[#f0f4f9] dark:bg-[#1e1f20] text-gray-800 dark:text-white outline-none"
                />
                <button
                  onClick={submitFeedback}
                  className="px-4 py-1.5 rounded-full bg-blue-600 text-white text-sm hover:bg-blue-700"
                >
                  Submit
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}