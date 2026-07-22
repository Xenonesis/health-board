'use client'

import { useState, useEffect, useRef } from 'react'

interface ApiState<T> {
  data: T | null
  loading: boolean
  error: Error | null
}

/**
 * Generic fetch-based hook that replaces the inline useEffect+fetch+useState
 * pattern used throughout the codebase.
 *
 * @param url    API URL to fetch (skip by passing null/undefined)
 * @param deps   Dependencies that trigger a re-fetch (defaults to [url])
 * @returns      { data, loading, error }
 *
 * @example
 *   const { data: procedures, loading } = useApi<Procedure[]>('/api/procedures')
 */
export function useApi<T = unknown>(
  url: string | null | undefined,
  deps?: unknown[],
): ApiState<T> {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: !!url,
    error: null,
  })

  const mountedRef = useRef(true)

  useEffect(() => {
    if (!url) {
      setState({ data: null, loading: false, error: null })
      return
    }

    mountedRef.current = true
    let cancelled = false

    setState((prev) => ({ ...prev, loading: true, error: null }))

    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}: ${r.statusText}`)
        return r.json()
      })
      .then((data) => {
        if (!cancelled && mountedRef.current) {
          setState({ data, loading: false, error: null })
        }
      })
      .catch((err: Error) => {
        if (!cancelled && mountedRef.current) {
          setState({ data: null, loading: false, error: err })
        }
      })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps ?? [url])

  return state
}
