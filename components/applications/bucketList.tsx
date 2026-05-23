"use client";

import { Item } from "@/app/models/item";
import {
  changeBucketListItemCompletionStatus,
  fetchBucketList,
} from "@/app/services/bucketlist.service";
import { useEffect, useState } from "react";

export default function BucketListAppContent() {
  const [loading, setLoading] = useState<boolean>(false);
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    async function fetchList() {
      try {
        setLoading(true);

        const response = await fetchBucketList();
        const data = await response.json();

        setItems(
          data.sort(
            (a: Item, b: Item) =>
              new Date(a.created_at).getTime() -
              new Date(b.created_at).getTime()
          )
        );
      } finally {
        setLoading(false);
      }
    }

    fetchList();
  }, []);

  async function onCheckboxChange(itemId: number, value: boolean) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, completed: value } : item
      )
    );

    try {
      await changeBucketListItemCompletionStatus(itemId, value);
    } catch (err) {
      console.error(err);

      setItems((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, completed: !value } : item
        )
      );
    }
  }

  return (
    <div className="w-full h-full max-h-150 overflow-y-scroll">
      {
        loading &&
        <div className="w-full h-50 flex items-center justify-center bg-white">
          <img src="/loading.png" alt="loading" className="w-50 h-50" />
        </div>
      }
      {
        !loading &&
        <>
          {/* Header */}
          <div className="h-18 bg-white border-b border-gray-200 flex items-end">
            <div className="w-1/12 border-r-2 border-red-400 h-full flex items-center justify-end text-2xl px-2"/>
            <div className="px-2 text-2xl font-bold">
              My Summer Bucket List
            </div>
          </div>

          {/* List */}
          {items.map((item, i) => (
            <div
              key={item.id}
              className="bg-white h-12 border-b border-gray-200 flex"
            >
              <div className="w-1/12 border-r-2 border-red-400 h-full flex items-center justify-end text-2xl px-2">
                {i + 1}.)
              </div>

              <div className="px-2 flex items-center">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={(e) =>
                    onCheckboxChange(item.id, e.currentTarget.checked)
                  }
                />

                <div className="m-2">{item.item}</div>
              </div>
            </div>
          ))}
        </>
      }
    </div>
  );
}