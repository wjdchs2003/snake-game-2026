// 게임 루프 관리 훅

import { useEffect, useRef } from 'react'

/**
 * 게임 루프 훅
 * callbackRef 패턴으로 stale closure 방지
 * @param callback - 매 tick 실행할 함수
 * @param speed - 실행 간격 (밀리초)
 * @param active - 게임 루프 활성화 여부
 */
export function useGameLoop(
  callback: () => void,
  speed: number,
  active: boolean
): void {
  // 최신 callback을 ref로 유지하여 stale closure 방지
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  useEffect(() => {
    if (!active) return

    const interval = setInterval(() => {
      callbackRef.current()
    }, speed)

    return () => clearInterval(interval)
  }, [speed, active])
}
