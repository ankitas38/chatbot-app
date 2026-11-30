export default function MessageBubble({ message, onRate }) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] bg-[#f0f4f9] dark:bg-[#282a2c] text-gray-800 dark:text-gray-100 rounded-3xl px-5 py-3 whitespace-pre-wrap">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3">
      <span className="w-8 h-8 shrink-0 rounded-full bg-gradient-to-bottom right from-blue-500 to-purple-500 text-white flex items-center justify-center text-sm">
        ✦
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-gray-800 dark:text-gray-100 whitespace-pre-wrap leading-7">
          {message.content}
        </div>

        {!message.temp && (
          <div className="flex gap-1 mt-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => onRate(message._id, star)}
                className={`text-lg ${
                  star <= (message.rating || 0) ? "text-yellow-500" : "text-gray-300 dark:text-gray-600"
                }`}
                title={`Rate ${star}`}
              >
                ★
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}