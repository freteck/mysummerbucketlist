"use client"

import { useState } from "react";

export default function NewItemAppContent() {
  const [screen, setScreen] = useState<"add" | "confirmation">("add");
  const [item, setItem] = useState<string>("");

  async function add() {
    await fetch("/api/apps/bucket-list", {
      method: "POST",
      body: JSON.stringify({
        item: item
      })
    })
    setScreen("confirmation");
    await new Promise(res => setTimeout(res, 2000));
    setItem("");
    setScreen("add");
  }

  function onItemUpdate(e: any) {
    setItem(e.target.value!)
  }

  return (
    <div className="w-full h-62.5 bg-white flex items-center justify-center flex-col">
      {
        screen === "add" &&
        <>
          <h1 className="text-2xl font-bold italic">Add A New Journey</h1>
          <div className="w-7/12 flex flex-col items-center">
            <input type="text" className="w-full mb-2!" onChange={(e) => onItemUpdate(e)}/>
            <button disabled={item.length === 0} onClick={add}>Add To My Bucket List</button>
          </div>
        </>
      }
      {
        screen === "confirmation" &&
        <div className="flex items-center">
          <img src="/check.png" width={50} className="mr-5!"/>
          <h1 className="text-3xl">Added!</h1>
          <img src="/check.png" width={50} className="ml-5!"/>
        </div>
      }

    </div>
  );
}
