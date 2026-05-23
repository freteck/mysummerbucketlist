"use client"

import { Item } from "@/app/models/item";
import { fetchBucketList } from "@/app/services/bucketlist.service";
import { useEffect, useState } from "react";


export default function BucketListAppContent() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    async function fetchList() {
      let list: any = await fetchBucketList();
      setItems(await list.json());
    }

    fetchList();
  },[]);

  return (
    <div className="w-full h-full max-h-150 overflow-y-scroll ">
      <div className="h-18 bg-white border-b border-gray-200 flex items-end">
        <div className="w-1/12 border-r-2 border-red-400 h-full flex items-center justify-end text-2xl px-2 ">
        </div>
        <div className="px-2 text-2xl font-bold">
          My Summer Bucket List
        </div>
      </div>
      {
        items.length > 0 &&
        items.map((item, i) =>
          <div key={i} className="bg-white h-12 border-b border-gray-200 flex">
            <div className="w-1/12 border-r-2 border-red-400 h-full flex items-center justify-end text-2xl px-2">
              {i+1}.)
            </div>
            <div className="px-2 flex items-center">
              <input type="checkbox" />
              <div className="m-2">{item.item}</div>
            </div>
          </div>
        )
      }

    </div>
  );
}
