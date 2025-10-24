import React from "react";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-[var(--sidebar)] p-4 text-[var(--sidebar-foreground)] border-r min-h-screen">
      <h2 className="text-lg font-semibold">Admin Dashboard</h2>
      <nav className="mt-4 space-y-2">
        <a href="/" className="block hover:underline">Dashboard</a>
        <a href="/feedback" className="block hover:underline">Feedback</a>
      </nav>
    </aside>
  );
};

export default Sidebar;
