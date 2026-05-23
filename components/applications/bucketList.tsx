"use client"

import { fetchBucketList } from "@/app/services/bucketlist.service";
import { useEffect } from "react";


export default function BucketListAppContent() {
  let items = [1,2,3,2,3,2,3,2,3,2,3,2,3]

  useEffect(() => {
    async function fetchList() {
      let list = fetchBucketList();
      console.log(list);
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
        items.map((item, i) =>
          <div className="bg-white h-12 border-b border-gray-200 flex">
            <div className="w-1/12 border-r-2 border-red-400 h-full flex items-center justify-end text-2xl px-2">
              {i+1}.)
            </div>
            <div className="px-2 flex items-center">
              <input type="checkbox" />
              <div className="m-2">Go to the beach</div>
            </div>
          </div>
        )
      }

    </div>
  );
}
