"use client"
import Draggable from "react-draggable";
import CloseButton from "./buttons/closeButton";
import { useRef } from 'react';
import { App } from "@/app/models/app";

export default function Window(props: {app: App, resizeable: boolean, onClose: () => void}) {
const nodeRef = useRef<HTMLDivElement | null>(null);
  return (
    <Draggable nodeRef={nodeRef} handle="#header">
      <div className="window" ref={nodeRef}>
        <div id="header" className="w-1/2 h-1/2 bg-[rgb(187,187,187)] w95-border grid grid-rows-[1.875rem_minmax(0,1fr)_1.5rem]">
          <div className="bg-[hsl(239,100%,22%)] h-7.5 w-full flex justify-between pl-1 pr-2 py-1">
            <div className="text-white cursor-default">{props.app.name}</div>
            <CloseButton onClose={props.onClose}/>
          </div>
          <div id="contents" className="w-full h-full p-2">
            {
              props.app.component
            }
          </div>
          <div id="footer" className="w-full h-2 flex justify-between relative">
            <div className="test"></div>
            {
              props.resizeable &&
                <img 
                  src="/size-handle.png" 
                  className="h-full absolute bottom-0 
                            right-0 origin-bottom-right scale-500 max-w-none 
                            cursor-nwse-resize"
                />
            }
          </div>
        </div>
      </div>
    </Draggable>
  );
}
