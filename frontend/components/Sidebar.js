import { useState } from "react";
import ProfileMenu from "./ProfileMenu";
import { getTopic } from "../utils/topics";

export const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21l-4.3-4.3" />
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6" />
  </svg>
);

const dayStart = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

function groupByDate(list) {
  const today = dayStart(new Date());
  const groups = { Today: [], Yesterday: [], "Previous 7 days": [], Older: [] };

  list.forEach((c) => {
    const diff = Math.round((today - dayStart(new Date(c.updatedAt))) / 86400000);
    if (diff <= 0) groups.Today.push(c);
    else if (diff === 1) groups.Yesterday.push(c);
    else if (diff <= 7) groups["Previous 7 days"].push(c);
    else groups.Older.push(c);
  });

  return Object.entries(groups).filter(([, items]) => items.length > 0);
}

export default function Sidebar({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
  user,
  onLogout,
  open,
  onToggle,
}) {
  const [query, setQuery] = useState("");

  const filtered = conversations.filter((c) =>
    c.title.toLowerCase().includes(query.trim().toLowerCase())
  );
  const groups = groupByDate(filtered);

  return (
    <aside
      className={`${open ? "w-72" : "w-0 invisible"} shrink-0 overflow-hidden h-full bg-[#f0f4f9] dark:bg-[#1e1f20] transition-all duration-300`}
    >
      <div className="w-72 h-full flex flex-col">
        {/* Brand + toggle */}
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-8 h-8 shrink-0 rounded-full text-white flex items-center justify-center text-sm"
              style={{ backgroundImage: "linear-gradient(135deg,#4285f4,#9b72cb,#d96570)" }}
            >
              ✦
            </span>
            <span className="font-semibold text-gray-800 dark:text-gray-100 truncate">
              {user?.settings?.chatbotName || "AI Assistant"}
            </span>
          </div>
          <button
            onClick={onToggle}
            className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
            title="Close the Sidebar"
          >
            <MenuIcon />
          </button>
        </div>

        {/* New chat (bina box ke) */}
        <div className="px-3">
          <button
            onClick={onNew}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-full text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <PlusIcon />
            New Chat
          </button>
        </div>

        {/* Search */}
        <div className="px-3 pt-2">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#131314] text-gray-500">
            <SearchIcon />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chats"
              className="flex-1 min-w-0 bg-transparent outline-none text-sm text-gray-800 dark:text-gray-100 placeholder-gray-500"
            />
          </div>
        </div>

        {/* Chat list */}
        <div className="flex-1 overflow-y-auto px-3 pt-3 pb-4">
          {groups.length === 0 && (
            <p className="px-3 py-6 text-sm text-center text-gray-500">
              {query ? "No chat found" : "No chat yet"}
            </p>
          )}

          {groups.map(([label, items]) => (
            <div key={label} className="mb-3">
              <p className="px-3 pb-1 text-xs font-medium text-gray-500">{label}</p>
              <div className="space-y-0.5">
                {items.map((c) => (
                  <div
                    key={c._id}
                    className={`group flex items-center rounded-full ${
                      activeId === c._id
                        ? "bg-[#d3e3fd] dark:bg-[#004a77]"
                        : "hover:bg-gray-200 dark:hover:bg-gray-700"
                    }`}
                  >
                    <button
                      onClick={() => onSelect(c._id)}
                      className="flex-1 min-w-0 text-left pl-4 pr-2 py-2 text-sm truncate text-gray-800 dark:text-gray-200"
                      title={c.title}
                    >
                      <span className="mr-2">{getTopic(c.topic || "health")?.icon}</span>
                      {c.title}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(c._id);
                      }}
                      className="mr-2 p-1.5 rounded-full text-gray-500 opacity-0 group-hover:opacity-100 hover:text-red-500 hover:bg-white/60 dark:hover:bg-black/30"
                      title="Chat delete karo"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Profile */}
        <div className="p-3 border-t border-gray-200 dark:border-gray-700">
          <ProfileMenu user={user} onLogout={onLogout} />
        </div>
      </div>
    </aside>
  );
}