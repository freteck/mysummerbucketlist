import { App } from "@/app/models/app";
import { AppLibrary } from "@/app/utils/appLibrary";

export default function AppLink(props: {appId: string, onClick: () => void}) {
  let app: App = AppLibrary.apps.find((app) => app.id === props.appId)!;
  
  return (
    <div className="flex flex-col items-center w-16 m-5" onClick={() => props.onClick()}>
      <img src={app.iconPath} alt={`${app.name} icon`} className="w-16 h-16"/>
      <h3 className="w-full text-center text-white pt-2">{app.name}</h3>
    </div>
  );
}