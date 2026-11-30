import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function ProfileMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const itemClass =
    "block w-full text-left px-4 py-2.5 rounded-full text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700";

  return (
    <div ref={ref} className="relative">
      {open && (
        <div className="absolute bottom-full left-0 mb-2 w-full rounded-2xl bg-white dark:bg-[#282a2c] shadow-lg border border-gray-200 dark:border-gray-700 p-3 z-50">
          <div className="flex flex-col items-center text-center pt-2 pb-3">
            <span className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-medium">
              {user?.name?.[0]?.toUpperCase()}
            </span>
            <p className="mt-2 font-medium text-gray-800 dark:text-gray-100 truncate max-w-full">
              {user?.name}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-full">
              {user?.email}
            </p>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-600 pt-2 space-y-1">
            <Link href="/settings" className={itemClass}>
              Settings
            </Link>
            {user?.role === "admin" && (
              <Link href="/admin" className={itemClass}>
                Admin Panel
              </Link>
            )}
            <button
              onClick={onLogout}
              className="block w-full text-left px-4 py-2.5 rounded-full text-sm text-red-500 hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              Logout
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-3 py-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-left"
        title="Profile"
      >
        <span className="w-9 h-9 shrink-0 rounded-full bg-blue-600 text-white flex items-center justify-center font-medium">
          {user?.name?.[0]?.toUpperCase()}
        </span>
        <span className="truncate text-sm font-medium text-gray-800 dark:text-gray-100">
          {user?.name}
        </span>
      </button>
    </div>
  );
}