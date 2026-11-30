import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import api from "../services/api";
import { useAuth } from "../utils/AuthContext";
export default function Admin() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState(null);
  useEffect(() => {
    if (loading) return;
    if (!user || user.role !== "admin") {
      router.replace("/chat");
      return;
    }
    api
      .get("/api/admin/stats")
      .then((res) => setStats(res.data))
      .catch(() => router.replace("/chat"));
  }, [user, loading, router]);
  if (!stats) return <p className="p-6">Loading...</p>;
  const cards = [
    ["Total Users", stats.totalUsers],
    ["Conversations", stats.totalConversations],
    ["Messages", stats.totalMessages],
    ["Avg Rating", stats.avgRating ?? "N/A"],
    ["Ratings Count", stats.ratedCount],
  ];
  return (
    <div className="p-8 min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <Link href="/chat" className="text-blue-600">
          Back to chat
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {cards.map(([label, value]) => (
          <div key={label} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <h2 className="font-semibold mb-2">Messages (last 7 days)</h2>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 mb-8">
        {stats.messagesPerDay.length === 0 && <p>No Data</p>}
        {stats.messagesPerDay.map((d) => (
          <p key={d._id}>
            {d._id}: {d.count}
          </p>
        ))}
      </div>
      <h2 className="font-semibold mb-2">Recent Users</h2>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4">
        {stats.recentUsers.map((u) => (
          <p key={u._id}>
            {u.name} ({u.email})
          </p>
        ))}
      </div>
    </div>
  );
}