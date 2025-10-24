import React from "react";
import Sidebar from "@/components/Sidebar";
import FeedbackCard from "@/components/FeedbackCard";
import { feedbackCards } from "@/data/cards";

const Dashboard = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 bg-[var(--background)] text-[var(--foreground)]">
        <h1 className="text-2xl font-bold mb-4">Feedback Forms</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {feedbackCards.map((card) => (
            <FeedbackCard key={card.id} {...card} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
