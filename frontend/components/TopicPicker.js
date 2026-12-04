import { TOPIC_LIST } from "../utils/topics";

export default function TopicPicker({ onPick, chatbotName }) {
  return (
    <div className="mt-16">
      <h1
        className="text-5xl font-semibold bg-clip-text text-transparent pb-1"
        style={{ backgroundImage: "linear-gradient(90deg,#4285f4,#9b72cb,#d96570)" }}
      >
        Namaste!
      </h1>
      <p className="text-2xl font-medium text-gray-400 dark:text-gray-500 mt-2">
        Hi, I am {chatbotName}. Choose a topic to start chatting.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
        {TOPIC_LIST.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => onPick(t.key)}
            className="text-left rounded-2xl bg-[#f0f4f9] dark:bg-[#1e1f20] p-5 border-2 border-transparent hover:border-blue-600 transition"
          >
            <span className="text-3xl">{t.icon}</span>
            <p className="mt-3 font-medium text-gray-800 dark:text-gray-100">{t.label}</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{t.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}