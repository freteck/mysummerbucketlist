import { AppLibrary } from "@/app/utils/appLibrary";
import TaskbarClock from "./taskbar_clock";

export default function TaskBar() {
  return (
    <div className="w-full h-full bg-[rgb(187,187,187)] flex justify-between items-center px-3">
      <div>
        {
          AppLibrary.apps.map((app) => (
            <button key={app.id} className="px-5" onClick={() => console.log(app.id)}>
              {app.name}
            </button>
          ))
        }
      </div>
      <TaskbarClock/>
    </div>
  );
}
