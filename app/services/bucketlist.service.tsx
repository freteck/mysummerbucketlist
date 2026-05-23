
export async function fetchBucketList() {
  return await fetch(`/api/apps/bucket-list`);
}