import { AppLibrary } from "@/app/utils/appLibrary";
import TaskbarClock from "./taskbar_clock";

export default function TaskBar() {
  return (
    <div className="w-full h-full bg-[rgb(187,187,187)] flex justify-between items-center px-3">
      <div>

      </div>
      <TaskbarClock/>
    </div>
  );
}
