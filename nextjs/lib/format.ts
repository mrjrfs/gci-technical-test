const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
});

export function formatDate(isoString: string): string {
  return dateFormatter.format(new Date(isoString));
}

export function parsePageParam(pageParam?: string): number {
  const parsed = Number(pageParam ?? "1");
  return Number.isInteger(parsed) && parsed >= 1 ? parsed : 1;
}
