// Simple fuzzy scorer: contiguous match gets higher weight, otherwise subsequence
export function fuzzyMatch(query, text) {
  if (!query || !text) return 0
  const q = query.toLowerCase()
  const t = text.toLowerCase()
  if (t.includes(q)) return q.length * 4
  let qi = 0
  let score = 0
  for (let i = 0; i < t.length && qi < q.length; i++) {
    if (t[i] === q[qi]) {
      score += 1.2
      qi++
    }
  }
  return qi === q.length ? Math.round(score) : 0
}


