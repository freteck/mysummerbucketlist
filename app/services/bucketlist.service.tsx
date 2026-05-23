
export async function fetchBucketList() {
  return await fetch(`/api/apps/bucket-list`);
}

export async function changeBucketListItemCompletionStatus(id: number, completed: boolean) {
  return await fetch(`/api/apps/bucket-list`, {
    method: "PATCH",
    body: JSON.stringify({
      id: id,
      completed: completed
    })
  });
}