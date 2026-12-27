// Choose once per document, keeping the previous selection out of the draw.
function pickFeature(items, key, identify) {
  let previous
  try { previous = sessionStorage.getItem(key) } catch {}
  const remaining = items.filter(item => String(identify(item)) !== previous)
  const pool = remaining.length ? remaining : items
  const choice = pool[Math.floor(Math.random() * pool.length)]
  try { sessionStorage.setItem(key, String(identify(choice))) } catch {}
  return choice
}

const spotlight = document.querySelector('.spot')
if (spotlight && spaceTerms.length) {
  const term = pickFeature(spaceTerms, 'bas.term', t => t.slug)
  spotlight.href = '#' + term.slug
  spotlight.querySelector('strong').textContent = term.name
  spotlight.querySelector('span:not(.sp-tag)').textContent = term.defn
}
