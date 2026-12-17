/** "NR-35 - Trabalho em altura" → { category: "NR-35", name: "Trabalho em altura" } */
export const splitTitle = (title: string) => {
  const [category, ...rest] = title.split(/\s[-—–]\s/)
  return rest.length ? { category, name: rest.join(" — ") } : { category: "", name: title }
}
