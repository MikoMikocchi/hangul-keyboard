import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'jamo:learn-progress:v1'

function readStoredProgress() {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' && parsed.lessons && typeof parsed.lessons === 'object'
      ? parsed.lessons
      : {}
  } catch {
    return {}
  }
}

function writeStoredProgress(lessons) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, lessons }))
  } catch {
    // Private browsing or a disabled storage API should never break practice.
  }
}

export function isLessonComplete(record) {
  return Boolean(record?.letterDone && record?.wordsDone)
}

export function useLearnProgress() {
  const [lessons, setLessons] = useState(readStoredProgress)

  useEffect(() => {
    writeStoredProgress(lessons)
  }, [lessons])

  const markDrillComplete = useCallback((lessonId, drill, stats) => {
    setLessons((previous) => {
      const current = previous[lessonId] ?? {}
      const nextRecord = { ...current }

      if (drill === 'letter') {
        nextRecord.letterDone = true
      } else {
        nextRecord.wordsDone = true
        nextRecord.bestKpm = Math.max(current.bestKpm ?? 0, Math.round(stats.kpm))
        nextRecord.bestAccuracy = Math.max(current.bestAccuracy ?? 0, Math.round(stats.accuracy))
      }

      return { ...previous, [lessonId]: nextRecord }
    })
  }, [])

  const resetProgress = useCallback(() => {
    setLessons({})
  }, [])

  return { lessons, markDrillComplete, resetProgress }
}
