// Local, account-free practice progress: per-letter records and best scores,
// plus per-key accuracy/latency counters.

const STORAGE_KEY = 'hangul-keyboard:practice:v1'

function emptyProgress() {
  return { letters: {}, keys: {} }
}

export function loadProgress() {
  if (typeof window === 'undefined') return emptyProgress()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyProgress()
    const parsed = JSON.parse(raw)
    return {
      letters:
        parsed && parsed.letters && typeof parsed.letters === 'object' ? parsed.letters : {},
      keys: parsed && parsed.keys && typeof parsed.keys === 'object' ? parsed.keys : {},
    }
  } catch {
    return emptyProgress()
  }
}

function saveProgress(progress) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Storage can be unavailable or full; the workout still works unsaved.
  }
}

export function getLetterProgress(progress, letterId) {
  return progress?.letters?.[letterId] ?? null
}

/**
 * Record a finished workout: the letter's record and the raw per-key log.
 */
export function recordWorkout(progress, { letterId, stats, keyLog = [], now = Date.now() }) {
  const next = {
    letters: { ...progress.letters },
    keys: { ...progress.keys },
  }

  const previous = next.letters[letterId] ?? {}
  next.letters[letterId] = {
    ...previous,
    sessions: (previous.sessions ?? 0) + 1,
    attempts: (previous.attempts ?? 0) + stats.attempts,
    errors: (previous.errors ?? 0) + stats.errors,
    totalMs: (previous.totalMs ?? 0) + stats.elapsedMs,
    bestKpm: Math.max(previous.bestKpm ?? 0, Math.round(stats.kpm)),
    bestAccuracy: Math.max(previous.bestAccuracy ?? 0, Math.round(stats.accuracy)),
    lastPracticedAt: now,
  }

  for (const entry of keyLog) {
    const keyId = `${entry.code}${entry.shift ? '+Shift' : ''}`
    const keyPrevious = next.keys[keyId] ?? {}
    next.keys[keyId] = {
      ...keyPrevious,
      attempts: (keyPrevious.attempts ?? 0) + 1,
      errors: (keyPrevious.errors ?? 0) + (entry.ok ? 0 : 1),
      totalMs: (keyPrevious.totalMs ?? 0) + Math.max(0, entry.latencyMs ?? 0),
    }
  }

  saveProgress(next)
  return next
}
