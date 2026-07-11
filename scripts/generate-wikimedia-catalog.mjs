import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const CATEGORY_URL =
  'https://commons.wikimedia.org/wiki/Category:Featured_pictures_on_Wikimedia_Commons'
const TARGET_COUNT = 180
const OUTPUT_PATH = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../public/data/wikimedia-images.json',
)

const response = await fetch(CATEGORY_URL, {
  headers: {
    'User-Agent': 'TryToFocus/1.0 (Wikimedia Commons featured-image catalog)',
  },
})

if (!response.ok) {
  throw new Error(`Wikimedia Commons returned ${response.status}`)
}

const html = await response.text()
const filePattern = /href="\/wiki\/File:([^"#]+\.(?:jpe?g|png|webp))"/gi
const files = []
const seen = new Set()

for (const match of html.matchAll(filePattern)) {
  const file = decodeURIComponent(match[1]).replaceAll('_', ' ')
  if (seen.has(file)) continue
  seen.add(file)
  files.push(file)
  if (files.length === TARGET_COUNT) break
}

if (files.length < 150) {
  throw new Error(`Only ${files.length} suitable image links were found; at least 150 are required.`)
}

const images = files.map((file, index) => ({
  id: `commons-${String(index + 1).padStart(3, '0')}`,
  file,
  title: file.replace(/\.[^.]+$/, ''),
  imageUrl: `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(file)}?width=1600`,
  commonsPageUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
}))

const catalog = {
  source: 'Wikimedia Commons',
  sourceCategory: CATEGORY_URL,
  count: images.length,
  note: 'Each commonsPageUrl contains the creator attribution and license for its image.',
  images,
}

await mkdir(dirname(OUTPUT_PATH), { recursive: true })
await writeFile(OUTPUT_PATH, `${JSON.stringify(catalog, null, 2)}\n`, 'utf8')
console.log(`Wrote ${images.length} image records to ${OUTPUT_PATH}`)
