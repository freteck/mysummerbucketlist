"use client"

import Desktop from "@/components/desktop";
import TaskBar from "@/components/taskbar/taskbar";

export default function Home() {
  return (
    <div className="">
      <main className="h-screen">
        <Desktop/>
        <TaskBar/>
      </main>
    </div>
  );
}
