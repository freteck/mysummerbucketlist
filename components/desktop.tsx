import Window from "./window";
import { AppLibrary } from "@/app/utils/appLibrary";
import AppLink from "./appLink";
import { v4 as uuid } from 'uuid';
import { Process } from "@/app/models/process";
import { useState } from "react";
import { App } from "@/app/models/app";

export default function Desktop() {
  const [processes, setProcesses] = useState<Process[]>([]);

  function launch(app: App) {
    console.log(app.name)
    const process: Process = {
      id: uuid(),
      app: app
    };
    setProcesses([...processes, process]);
  }

  function close(processId: string) {
    setProcesses(processes.filter((p) => p.id !== processId))
  }
  
  return (
    <div className="w-full h-full p-5">
      <div>
        {
          AppLibrary.apps.map((app) => (
              <AppLink key={app.id} appId={app.id} onClick={() => launch(app)}/>
          ))
        }
      </div>
      {
        processes.map((process) => (
          <Window key={process.id} app={process.app} resizeable={false} onClose={() => close(process.id)}/>
        ))
      }
    </div>
  );
}
``