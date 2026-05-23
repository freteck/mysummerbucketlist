import BucketListAppContent from "@/components/applications/bucketList";
import { App } from "../models/app";
import NewItemAppContent from "@/components/applications/newItem";

export class AppLibrary {
  static apps: App[] = [
    {
      id: "bucket-list",
      name: "Bucket List",
      iconPath: "/icons/bucket.png",
      component: <BucketListAppContent/>
    },
    {
      id: "new-item",
      name: "New List Item",
      iconPath: "/icons/new.png",
      component: <NewItemAppContent/>
    }
  ]
}