import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import api from "../services/api";
import { useAuth } from "../utils/AuthContext";

export default function Settings() {
  const { user, setUser, loading } = useAuth();
  const router = useRouter();
  const [chatbotName, setChatbotName] = useState("");
  const [theme, setTheme] = useState("light");
  const [msg, setMsg] = useState({ text: "", ok: true });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
    if (user) {
      setChatbotName(user.settings?.chatbotName || "");
      setTheme(user.settings?.theme || "light");
    }
  }, [user, loading, router]);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg({ text: "", ok: true });
    try {
      const { data } = await api.put("/api/users/settings", { chatbotName, theme });
      setUser((prev) => ({ ...prev, settings: data.settings }));
      setMsg({ text: "Setting saved", ok: true });
    } catch {
      setMsg({ text: "Didn't save, Try Again", ok: false });
    } finally {
      setSaving(false);
    }
  };

  if (loading || !user) return <p className="p-6">Loading...</p>;

  const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2";
  const cardClass = "rounded-2xl bg-[#f0f4f9] dark:bg-[#1e1f20] p-6";

  const themeCard = (value, label, preview) => (
    <button
      type="button"
      onClick={() => setTheme(value)}
      className={`flex-1 rounded-2xl p-3 text-left border-2 transition ${
        theme === value
          ? "border-blue-600"
          : "border-transparent hover:border-gray-300 dark:hover:border-gray-600"
      } bg-white dark:bg-[#131314]`}
    >
      <div className={`h-16 rounded-xl mb-2 ${preview} flex flex-col gap-1.5 p-2`}>
        <span className="h-2 w-2/3 rounded-full bg-gray-400/60"></span>
        <span className="h-2 w-1/2 rounded-full bg-blue-500/70"></span>
      </div>
      <span className="text-sm font-medium text-gray-800 dark:text-gray-100">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-[#131314]">
      <div className="flex items-center gap-3 px-4 py-3">
        <Link
          href="/chat"
          className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          title="Chat par wapas"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </Link>
        <span className="text-lg font-medium text-gray-700 dark:text-gray-200">Settings</span>
      </div>

      <form onSubmit={save} className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div className={`${cardClass} flex items-center gap-4`}>
          <span className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-medium">
            {user.name?.[0]?.toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="font-medium text-gray-800 dark:text-gray-100 truncate">{user.name}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
          </div>
        </div>

        <div className={cardClass}>
          <h2 className="text-base font-medium text-gray-800 dark:text-gray-100 mb-4">Chatbot</h2>
          <label className={labelClass}>Chatbot Name</label>
          <input
            value={chatbotName}
            onChange={(e) => setChatbotName(e.target.value)}
            maxLength={30}
            className="w-full rounded-xl bg-white dark:bg-[#131314] border border-gray-300 dark:border-gray-600 px-4 py-2.5 text-gray-800 dark:text-white outline-none focus:border-blue-600"
          />
        </div>

        <div className={cardClass}>
          <h2 className="text-base font-medium text-gray-800 dark:text-gray-100 mb-4">Appearance</h2>
          <div className="flex gap-3">
            {themeCard("light", "Light", "bg-gray-100")}
            {themeCard("dark", "Dark", "bg-gray-800")}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            disabled={saving}
            className="px-8 py-2.5 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save"}
          </button>
          {msg.text && (
            <p className={`text-sm ${msg.ok ? "text-green-600" : "text-red-500"}`}>{msg.text}</p>
          )}
        </div>
      </form>
    </div>
  );
}