import React, { useState } from "react";
import { feedbackQuestions } from "@/data/questions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Sidebar from "@/components/Sidebar";

const Feedback = () => {
  const [current, setCurrent] = useState(0);
  const [chat, setChat] = useState([
    { sender: "bot", text: "Hi! Let's start your feedback session 😊" },
    { sender: "bot", text: `Question 1 of ${feedbackQuestions.length} — ${feedbackQuestions[0].question}` },
  ]);
  const [input, setInput] = useState("");

  const handleNext = () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    const botMsg = { sender: "bot", text: "Good! Let’s move to the next question." };
    const nextIndex = current + 1;

    let updatedChat = [...chat, userMsg, botMsg];
    if (nextIndex < feedbackQuestions.length) {
      updatedChat.push({
        sender: "bot",
        text: `Question ${nextIndex + 1} of ${feedbackQuestions.length} — ${feedbackQuestions[nextIndex].question}`,
      });
      setCurrent(nextIndex);
    } else {
      updatedChat.push({ sender: "bot", text: "Thank you! You’ve completed all questions 🎉" });
    }

    setChat(updatedChat);
    setInput("");
  };

  return (
    <div className="flex min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Sidebar />
      <div className="flex-1 flex">
        {/* Chat Area */}
        <div className="w-2/3 border-r p-6 flex flex-col">
          <Card className="flex-1 overflow-y-auto mb-4 p-4 space-y-2">
            {chat.map((msg, index) => (
              <div key={index} className={msg.sender === "user" ? "text-right" : "text-left"}>
                <span
                  className={`inline-block px-3 py-2 rounded-lg ${
                    msg.sender === "user"
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "bg-[var(--muted)] text-[var(--foreground)]"
                  }`}
                >
                  {msg.text}
                </span>
              </div>
            ))}
          </Card>

          <div className="flex gap-2">
            <Input
              placeholder="Type your answer..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleNext(); }}
            />
            <Button onClick={handleNext}>Send</Button>
          </div>
        </div>

        {/* Questions List */}
        <div className="w-1/3 p-6 bg-[var(--card)] border-l overflow-y-auto">
          <CardHeader>
            <CardTitle>All Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {feedbackQuestions.map((q, i) => (
                <li
                  key={q.id}
                  className={`p-2 rounded ${
                    i === current ? "bg-[var(--accent)] text-[var(--accent-foreground)] font-semibold" : ""
                  }`}
                >
                  {q.question}
                </li>
              ))}
            </ul>
          </CardContent>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
