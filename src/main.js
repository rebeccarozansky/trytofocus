import './style.css'

const fallbackFrames = [
  {
    file: 'Kabukicho red gate and colorful neon street signs at night, Shinjuku, Tokyo, Japan.jpg',
    title: 'Kabukichō after dark',
    location: 'Shinjuku, Tokyo',
    artist: 'Basile Morin',
    license: 'CC BY-SA 4.0',
    focus: 73,
    position: '50% 50%',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Kabukicho_red_gate_and_colorful_neon_street_signs_at_night%2C_Shinjuku%2C_Tokyo%2C_Japan.jpg/1920px-Kabukicho_red_gate_and_colorful_neon_street_signs_at_night%2C_Shinjuku%2C_Tokyo%2C_Japan.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Kabukicho_red_gate_and_colorful_neon_street_signs_at_night,_Shinjuku,_Tokyo,_Japan.jpg',
  },
  {
    file: 'Moraine Lake 17092005.jpg',
    title: 'Valley of the Ten Peaks',
    location: 'Alberta, Canada',
    artist: 'Gorgo',
    license: 'Public domain',
    focus: 38,
    position: '50% 48%',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Moraine_Lake_17092005.jpg/1920px-Moraine_Lake_17092005.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Moraine_Lake_17092005.jpg',
  },
  {
    file: 'Eisvogel kingfisher.jpg',
    title: 'Common kingfisher',
    location: 'Close study',
    artist: 'Frank-2.0',
    license: 'CC0',
    focus: 61,
    position: '53% 47%',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Eisvogel_kingfisher.jpg/1920px-Eisvogel_kingfisher.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Eisvogel_kingfisher.jpg',
  },
  {
    file: 'Interior of the Tokyo International Forum Glass Building, Japan.jpg',
    title: 'Tokyo International Forum',
    location: 'Chiyoda, Tokyo',
    artist: 'Basile Morin',
    license: 'CC BY-SA 4.0',
    focus: 24,
    position: '50% 48%',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Interior_of_the_Tokyo_International_Forum_Glass_Building%2C_Japan.jpg/1920px-Interior_of_the_Tokyo_International_Forum_Glass_Building%2C_Japan.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Interior_of_the_Tokyo_International_Forum_Glass_Building,_Japan.jpg',
  },
  {
    file: 'Portrait of a red fox in Rautas fjällurskog.jpg',
    title: 'Red fox in winter',
    location: 'Rautas, Sweden',
    artist: 'ClaudiaTen',
    license: 'CC BY-SA 4.0',
    focus: 82,
    position: '50% 42%',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Portrait_of_a_red_fox_in_Rautas_fj%C3%A4llurskog.jpg/1920px-Portrait_of_a_red_fox_in_Rautas_fj%C3%A4llurskog.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Portrait_of_a_red_fox_in_Rautas_fj%C3%A4llurskog.jpg',
  },
  {
    file: 'Dotonbori, Osaka, at night, November 2016.jpg',
    title: 'Dōtonbori at night',
    location: 'Osaka, Japan',
    artist: 'Martin Falbisoner',
    license: 'CC BY-SA 4.0',
    focus: 47,
    position: '50% 46%',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Dotonbori%2C_Osaka%2C_at_night%2C_November_2016.jpg/1920px-Dotonbori%2C_Osaka%2C_at_night%2C_November_2016.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Dotonbori,_Osaka,_at_night,_November_2016.jpg',
  },
]

const CATALOG_URL = `${import.meta.env.BASE_URL}data/wikimedia-images.json`
const ROLL_SIZE = 6
const LAST_ROLL_KEY = 'try-to-focus:last-roll'

const scaleTicks = Array.from({ length: 21 }, (_, index) => {
  const type = index % 5 === 0 ? 'is-major' : index % 2 === 0 ? 'is-medium' : ''
  return `<span class="scale-tick ${type}" style="--tick-index: ${index}"></span>`
}).join('')

document.querySelector('#app').innerHTML = `
  <div class="site-shell">
    <header class="site-header">
      <div class="wordmark" aria-label="Try to Focus">
        <span>TRY TO</span>
        <strong>FOCUS</strong>
      </div>
      <p class="site-note">A manual focus exercise</p>
      <div class="round-status">
        <span class="status-light" aria-hidden="true"></span>
        <span id="roundStatus">Frame 01 / 06</span>
      </div>
    </header>

    <main class="experience">
      <p class="instruction-line"><span>01</span> The camera doesn't know. Trust your eye.</p>

      <section class="camera" aria-label="Back of a manual film camera">
        <div class="camera-top" aria-hidden="true">
          <div class="rewind-dial">
            <span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
          <div class="camera-model"><strong>T / F</strong><small>OPTICAL SYSTEM&nbsp;&nbsp;•&nbsp;&nbsp;35</small></div>
          <div class="exposure-dial">
            <span>2</span><span>4</span><span>8</span><span>15</span><span>30</span>
          </div>
        </div>

        <div class="camera-back">
          <div class="screen-assembly">
            <div class="viewfinder-bezel">
              <div class="viewfinder is-loading" id="viewfinder">
                <img id="frameImage" alt="" draggable="false" />
                <div class="glass-vignette" aria-hidden="true"></div>
                <div class="film-grain" aria-hidden="true"></div>

                <div class="finder-data" aria-hidden="true">
                  <span id="finderFrame">01</span>
                  <span class="finder-center-mark"></span>
                  <span>400&nbsp;&nbsp;F2.8</span>
                </div>

                <div class="focus-screen" aria-hidden="true">
                  <span class="frame-corner top-left"></span>
                  <span class="frame-corner top-right"></span>
                  <span class="frame-corner bottom-left"></span>
                  <span class="frame-corner bottom-right"></span>
                  <span class="focus-prism">
                    <i class="prism-line prism-line-top"></i>
                    <i class="prism-line prism-line-bottom"></i>
                  </span>
                  <span class="focus-dot"></span>
                </div>

                <div class="focus-hint" id="focusHint">
                  <span></span>
                  <p>Move the focus rail<br />until the frame resolves</p>
                </div>

                <div class="loading-frame" aria-hidden="true">
                  <span></span>
                  <p>Advancing film</p>
                </div>

                <div class="result-card" id="resultCard" hidden>
                  <span id="resultFrame">Frame 01</span>
                  <div><strong id="resultScore">—</strong><small>/ 10</small></div>
                  <p id="resultLabel">Tack sharp</p>
                  <em id="resultDirection">Plane matched</em>
                </div>

                <div class="roll-summary" id="rollSummary" hidden>
                  <p>Roll complete</p>
                  <div class="average-score"><strong id="averageScore">—</strong><span>/ 10<br />average</span></div>
                  <div class="score-strip" id="scoreStrip"></div>
                  <p class="summary-note" id="summaryNote"></p>
                </div>

                <div class="capture-flash" aria-hidden="true"></div>
              </div>
            </div>

            <div class="frame-caption">
              <div class="frame-subject">
                <span class="film-stock" aria-hidden="true"></span>
                <div><strong id="frameTitle">Loading frame</strong><small id="frameLocation">Wikimedia Commons</small></div>
              </div>
              <a id="frameCredit" href="#" target="_blank" rel="noreferrer">
                <span id="creditText">Image credit</span>
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" /></svg>
              </a>
            </div>
          </div>

          <aside class="focus-console" aria-labelledby="focusLabel">
            <div class="console-heading">
              <span id="focusLabel">Focus</span>
              <small>MF</small>
            </div>

            <div
              class="focus-rail"
              id="focusRail"
              role="slider"
              tabindex="0"
              aria-label="Manual focus distance"
              aria-orientation="vertical"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow="50"
            >
              <span class="distance-label label-far">Far</span>
              <div class="scale-marks" aria-hidden="true">${scaleTicks}</div>
              <span class="rail-line" aria-hidden="true"></span>
              <span class="rail-handle" aria-hidden="true"><i></i></span>
              <span class="distance-label label-near">Near</span>
            </div>

            <div class="score-readout" aria-live="polite">
              <span>Precision</span>
              <div><strong id="consoleScore">—</strong><small>/10</small></div>
            </div>

            <button class="check-button" id="checkButton" type="button">
              <span id="buttonLabel">Check focus</span>
              <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h11M10 5l4 4-4 4" /></svg>
            </button>
          </aside>
        </div>

        <div class="camera-bottom" aria-hidden="true">
          <span>NO. 184 006</span>
          <div class="film-window"><i></i><span>36</span></div>
          <span>MADE FOR MANUAL EYES</span>
        </div>
      </section>

      <footer class="experience-footer">
        <p><span class="keycap">SCROLL / DRAG</span> to focus <i></i> <span class="keycap">↑ ↓</span> to fine tune</p>
        <p>Six photographs from <a href="https://commons.wikimedia.org/" target="_blank" rel="noreferrer">Wikimedia Commons</a></p>
      </footer>
    </main>
  </div>
  <p class="sr-only" id="announcer" aria-live="assertive"></p>
`

const elements = {
  viewfinder: document.querySelector('#viewfinder'),
  image: document.querySelector('#frameImage'),
  focusRail: document.querySelector('#focusRail'),
  focusHint: document.querySelector('#focusHint'),
  checkButton: document.querySelector('#checkButton'),
  buttonLabel: document.querySelector('#buttonLabel'),
  consoleScore: document.querySelector('#consoleScore'),
  resultCard: document.querySelector('#resultCard'),
  resultFrame: document.querySelector('#resultFrame'),
  resultScore: document.querySelector('#resultScore'),
  resultLabel: document.querySelector('#resultLabel'),
  resultDirection: document.querySelector('#resultDirection'),
  rollSummary: document.querySelector('#rollSummary'),
  averageScore: document.querySelector('#averageScore'),
  scoreStrip: document.querySelector('#scoreStrip'),
  summaryNote: document.querySelector('#summaryNote'),
  roundStatus: document.querySelector('#roundStatus'),
  finderFrame: document.querySelector('#finderFrame'),
  frameTitle: document.querySelector('#frameTitle'),
  frameLocation: document.querySelector('#frameLocation'),
  frameCredit: document.querySelector('#frameCredit'),
  creditText: document.querySelector('#creditText'),
  announcer: document.querySelector('#announcer'),
}

let framePool = fallbackFrames
let roll = []
let results = []
let frameIndex = 0
let focusValue = 50
let wheelDelta = 0
let mode = 'loading'
let fallbackUsed = false

const shuffle = (items) => {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]]
  }
  return copy
}

const pad = (value) => String(value).padStart(2, '0')

const focusFromFile = (file) => {
  let hash = 0
  for (const character of file) hash = (hash * 31 + character.codePointAt(0)) >>> 0
  return 12 + (hash % 77)
}

const loadImageCatalog = async () => {
  const response = await fetch(CATALOG_URL, { cache: 'no-store' })
  if (!response.ok) throw new Error(`Image catalog returned ${response.status}`)

  const catalog = await response.json()
  if (!Array.isArray(catalog.images) || catalog.images.length < ROLL_SIZE) {
    throw new Error('Image catalog does not contain enough images')
  }

  return catalog.images.map((image) => ({
    file: image.file,
    title: image.title,
    location: 'Wikimedia Commons',
    artist: 'Wikimedia Commons',
    license: 'Credit & license',
    creditAria: `${image.title}. Open the Wikimedia Commons source page for creator attribution and license details.`,
    focus: focusFromFile(image.file),
    position: '50% 50%',
    src: image.imageUrl,
    page: image.commonsPageUrl,
  }))
}

const getPreviousRollFiles = () => {
  if (roll.length > 0) return new Set(roll.map(({ file }) => file))

  try {
    const storedFiles = JSON.parse(sessionStorage.getItem(LAST_ROLL_KEY) ?? '[]')
    return new Set(Array.isArray(storedFiles) ? storedFiles : [])
  } catch {
    return new Set()
  }
}

const rememberRoll = () => {
  try {
    sessionStorage.setItem(LAST_ROLL_KEY, JSON.stringify(roll.map(({ file }) => file)))
  } catch {
    // The game still works when browser storage is unavailable.
  }
}

const startingFocus = (target) => {
  const options = [6, 14, 25, 39, 55, 70, 86, 95].filter(
    (value) => Math.abs(value - target) >= 27,
  )
  return options[Math.floor(Math.random() * options.length)]
}

const getRating = (score) => {
  if (score >= 9.8) return 'Tack sharp'
  if (score >= 8.5) return 'Nearly there'
  if (score >= 6.5) return 'A little soft'
  if (score >= 4) return 'Missed focus'
  return 'Way off'
}

const setFocus = (value, announce = false, dismissHint = true) => {
  if (mode !== 'focusing') return

  focusValue = Math.max(0, Math.min(100, Math.round(value)))
  const target = roll[frameIndex].focus
  const difference = focusValue - target
  const distance = Math.abs(difference)
  const blur = distance < 0.8 ? 0 : Math.min(12.5, distance * 0.225)
  const split = Math.max(-9, Math.min(9, difference * 0.18))

  elements.viewfinder.style.setProperty('--focus-blur', `${blur.toFixed(2)}px`)
  elements.viewfinder.style.setProperty('--image-scale', (1.025 + blur * 0.0035).toFixed(3))
  elements.viewfinder.style.setProperty('--split-shift', `${split.toFixed(2)}px`)
  elements.focusRail.style.setProperty('--focus-position', `${100 - focusValue}%`)
  elements.focusRail.setAttribute('aria-valuenow', String(focusValue))
  elements.focusRail.setAttribute(
    'aria-valuetext',
    `${focusValue} percent, ${focusValue > 67 ? 'far range' : focusValue < 34 ? 'near range' : 'middle range'}`,
  )

  if (dismissHint) elements.focusHint.classList.add('is-dismissed')
  if (announce) elements.announcer.textContent = `Focus ${focusValue} percent`
}

const setRailDisabled = (disabled) => {
  elements.focusRail.classList.toggle('is-disabled', disabled)
  elements.focusRail.setAttribute('aria-disabled', String(disabled))
}

const loadFrame = (index) => {
  const frame = roll[index]
  frameIndex = index
  mode = 'focusing'
  fallbackUsed = false
  wheelDelta = 0

  elements.resultCard.hidden = true
  elements.rollSummary.hidden = true
  elements.announcer.textContent = ''
  elements.focusHint.classList.remove('is-dismissed')
  elements.viewfinder.classList.add('is-loading')
  elements.consoleScore.textContent = '—'
  elements.buttonLabel.textContent = 'Check focus'
  elements.checkButton.classList.remove('is-next')
  elements.roundStatus.textContent = `Frame ${pad(index + 1)} / ${pad(roll.length)}`
  elements.finderFrame.textContent = pad(index + 1)
  elements.frameTitle.textContent = frame.title
  elements.frameLocation.textContent = frame.location
  elements.creditText.textContent = `${frame.artist} · ${frame.license}`
  elements.frameCredit.href = frame.page
  elements.frameCredit.setAttribute(
    'aria-label',
    frame.creditAria ??
      `${frame.title}, photograph by ${frame.artist}, ${frame.license}. Open on Wikimedia Commons.`,
  )

  elements.image.alt = frame.creditAria
    ? `${frame.title}. Image from Wikimedia Commons.`
    : `${frame.title}, ${frame.location}. Photograph by ${frame.artist}.`
  elements.image.style.objectPosition = frame.position
  elements.image.src = frame.src

  setRailDisabled(false)
  focusValue = startingFocus(frame.focus)
  setFocus(focusValue, false, false)
}

const captureFocus = () => {
  const target = roll[frameIndex].focus
  const difference = Math.abs(focusValue - target)
  const rawScore = difference <= 1 ? 10 : Math.max(0, 10 - (difference - 1) * 0.27)
  const score = Math.round(rawScore * 10) / 10
  const direction =
    difference <= 1
      ? 'Plane matched'
      : focusValue > target
        ? 'Focused behind subject'
        : 'Focused in front of subject'

  results.push({ score, difference, frame: roll[frameIndex] })
  mode = 'scored'
  setRailDisabled(true)

  elements.consoleScore.textContent = score.toFixed(1)
  elements.resultFrame.textContent = `Frame ${pad(frameIndex + 1)}`
  elements.resultScore.textContent = score.toFixed(1)
  elements.resultLabel.textContent = getRating(score)
  elements.resultDirection.textContent = direction
  elements.resultCard.hidden = false
  elements.buttonLabel.textContent = frameIndex === roll.length - 1 ? 'View the roll' : 'Next frame'
  elements.checkButton.classList.add('is-next')
  elements.viewfinder.classList.remove('is-captured')
  void elements.viewfinder.offsetWidth
  elements.viewfinder.classList.add('is-captured')
  elements.announcer.textContent = `Focus score ${score.toFixed(1)} out of 10. ${getRating(score)}. ${direction}.`
}

const showSummary = () => {
  mode = 'summary'
  elements.resultCard.hidden = true
  elements.rollSummary.hidden = false
  elements.viewfinder.classList.add('showing-summary')

  const average = results.reduce((total, result) => total + result.score, 0) / results.length
  elements.averageScore.textContent = average.toFixed(1)
  elements.scoreStrip.innerHTML = results
    .map(
      (result, index) => `
        <div>
          <span>${pad(index + 1)}</span>
          <strong>${result.score.toFixed(1)}</strong>
        </div>
      `,
    )
    .join('')

  elements.summaryNote.textContent =
    average >= 9
      ? 'A remarkably sharp roll.'
      : average >= 7
        ? 'Good eyes. One more roll should do it.'
        : average >= 5
          ? 'A promising contact sheet. Slow down and look again.'
          : 'Soft, but not lost. Reload and trust the image.'
  elements.consoleScore.textContent = average.toFixed(1)
  elements.buttonLabel.textContent = 'Reload film'
  elements.roundStatus.textContent = `Roll 01 · ${results.length} frames`
  elements.announcer.textContent = `Roll complete. Average focus score ${average.toFixed(1)} out of 10.`
}

const startRoll = () => {
  const previousFiles = getPreviousRollFiles()
  const freshFrames = framePool.filter(({ file }) => !previousFiles.has(file))
  const candidates = freshFrames.length >= ROLL_SIZE ? freshFrames : framePool

  roll = shuffle(candidates).slice(0, Math.min(ROLL_SIZE, candidates.length))
  results = []
  rememberRoll()
  elements.viewfinder.classList.remove('showing-summary')

  roll.forEach((frame) => {
    const preload = new Image()
    preload.src = frame.src
  })

  loadFrame(0)
}

const updateFocusFromPointer = (event) => {
  if (mode !== 'focusing') return
  const bounds = elements.focusRail.getBoundingClientRect()
  const percentage = 1 - (event.clientY - bounds.top) / bounds.height
  setFocus(percentage * 100)
}

const updateFocusFromWheel = (event) => {
  if (mode !== 'focusing' || event.deltaY === 0) return

  event.preventDefault()
  const deltaMultiplier =
    event.deltaMode === WheelEvent.DOM_DELTA_LINE
      ? 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
        ? elements.focusRail.clientHeight
        : 1
  const normalizedDelta = event.deltaY * deltaMultiplier

  if (wheelDelta !== 0 && Math.sign(normalizedDelta) !== Math.sign(wheelDelta)) {
    wheelDelta = 0
  }

  wheelDelta += normalizedDelta
  const steps = Math.min(4, Math.floor(Math.abs(wheelDelta) / 24))
  if (steps === 0) return

  wheelDelta -= Math.sign(wheelDelta) * steps * 24
  setFocus(focusValue - Math.sign(normalizedDelta) * steps)
}

elements.focusRail.addEventListener('pointerdown', (event) => {
  if (mode !== 'focusing') return
  elements.focusRail.setPointerCapture(event.pointerId)
  updateFocusFromPointer(event)
})

elements.focusRail.addEventListener('pointermove', (event) => {
  if (!elements.focusRail.hasPointerCapture(event.pointerId)) return
  updateFocusFromPointer(event)
})

elements.viewfinder.addEventListener('wheel', updateFocusFromWheel, { passive: false })
elements.focusRail.addEventListener('wheel', updateFocusFromWheel, { passive: false })

elements.focusRail.addEventListener('keydown', (event) => {
  if (mode !== 'focusing') return
  const step = event.shiftKey ? 5 : 1
  const actions = {
    ArrowUp: focusValue + step,
    ArrowRight: focusValue + step,
    ArrowDown: focusValue - step,
    ArrowLeft: focusValue - step,
    PageUp: focusValue + 10,
    PageDown: focusValue - 10,
    Home: 0,
    End: 100,
  }

  if (actions[event.key] !== undefined) {
    event.preventDefault()
    setFocus(actions[event.key], true)
  }

  if (event.key === 'Enter') {
    event.preventDefault()
    captureFocus()
  }
})

elements.checkButton.addEventListener('click', () => {
  if (mode === 'focusing') {
    captureFocus()
    return
  }

  if (mode === 'scored' && frameIndex < roll.length - 1) {
    loadFrame(frameIndex + 1)
    return
  }

  if (mode === 'scored') {
    showSummary()
    return
  }

  startRoll()
})

elements.image.addEventListener('load', () => {
  elements.viewfinder.classList.remove('is-loading')
})

elements.image.addEventListener('error', () => {
  if (!fallbackUsed) {
    fallbackUsed = true
    elements.image.src = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(roll[frameIndex].file)}?width=1600`
    return
  }

  elements.viewfinder.classList.remove('is-loading')
  elements.frameLocation.textContent = 'Image temporarily unavailable'
  elements.announcer.textContent = 'The Wikimedia Commons image could not be loaded. Try the next frame.'
})

const initializeGame = async () => {
  setRailDisabled(true)
  elements.checkButton.disabled = true
  elements.buttonLabel.textContent = 'Loading film'

  try {
    framePool = await loadImageCatalog()
  } catch (error) {
    console.error('Could not load the Wikimedia image catalog; using fallback frames.', error)
    framePool = fallbackFrames
    elements.announcer.textContent = 'The full image catalog could not be loaded. Using fallback frames.'
  }

  elements.checkButton.disabled = false
  startRoll()
}

initializeGame()