// 게임 루프 훅 테스트

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useGameLoop } from '../useGameLoop'

describe('useGameLoop', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('active가 true이면 지정된 speed 간격으로 callback 호출', () => {
    const callback = vi.fn()
    renderHook(() => useGameLoop(callback, 100, true))

    // 100ms가 지나면 1번 호출
    vi.advanceTimersByTime(100)
    expect(callback).toHaveBeenCalledTimes(1)

    // 추가 100ms 후 2번 호출
    vi.advanceTimersByTime(100)
    expect(callback).toHaveBeenCalledTimes(2)
  })

  it('active가 false이면 callback이 호출되지 않음', () => {
    const callback = vi.fn()
    renderHook(() => useGameLoop(callback, 100, false))

    vi.advanceTimersByTime(500)
    expect(callback).toHaveBeenCalledTimes(0)
  })

  it('언마운트 시 interval이 정리됨', () => {
    const callback = vi.fn()
    const { unmount } = renderHook(() => useGameLoop(callback, 100, true))

    // 100ms 후 1번 호출됨
    vi.advanceTimersByTime(100)
    expect(callback).toHaveBeenCalledTimes(1)

    // 언마운트 후 추가 호출 없음
    unmount()
    vi.advanceTimersByTime(300)
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('speed가 변경되면 interval이 새로운 속도로 재설정', () => {
    const callback = vi.fn()
    let speed = 200
    const { rerender } = renderHook(() => useGameLoop(callback, speed, true))

    // 200ms 간격으로 작동
    vi.advanceTimersByTime(200)
    expect(callback).toHaveBeenCalledTimes(1)

    // speed 변경
    speed = 100
    rerender()

    vi.advanceTimersByTime(100)
    expect(callback).toHaveBeenCalledTimes(2)
  })

  it('stale closure 없이 최신 callback 호출', () => {
    let count = 0
    const callback1 = vi.fn(() => { count++ })

    const { rerender } = renderHook(
      ({ cb }: { cb: () => void }) => useGameLoop(cb, 100, true),
      { initialProps: { cb: callback1 } }
    )

    vi.advanceTimersByTime(100)
    expect(count).toBe(1)

    // callback 변경
    const callback2 = vi.fn(() => { count += 10 })
    rerender({ cb: callback2 })

    vi.advanceTimersByTime(100)
    expect(count).toBe(11) // 이전 1 + 새 callback 10
  })
})
