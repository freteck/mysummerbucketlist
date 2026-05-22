import Window from "./window";
import { AppLibrary } from "@/app/utils/appLibrary";
import AppLink from "./appLink";
import { v4 as uuid } from 'uuid';
import { Process } from "@/app/models/process";
import { useState } from "react";

export default function Desktop() {
  const [processes, setProcesses] = useState<Process[]>([]);

  function launch(appName: string) {
    console.log(appName)
    const process: Process = {
      id: uuid(),
      name: appName,
    };
    setProcesses([...processes, process]);
  }

  function close(processId: string) {
    setProcesses(processes.filter((p) => p.id !== processId))
  }
  console.log(processes)

  return (
    <div className="w-full h-full p-5">
      <div>
        {
          AppLibrary.apps.map((app) => (
              <AppLink key={app.id} appId={app.id} onClick={() => launch(app.name)}/>
          ))
        }
      </div>
      {
        processes.map((process) => (
          <Window key={process.id} title={process.name} resizeable={true} onClose={() => close(process.id)}/>
        ))
      }
    </div>
  );
}
``