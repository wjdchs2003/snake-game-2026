// 키보드 입력 관리 훅

import { useState, useEffect } from 'react'
import type { Direction } from '../types/game'
import { isOppositeDirection } from '../utils/gameLogic'

// 키 -> 방향 매핑 테이블
const KEY_MAP: Record<string, Direction> = {
  ArrowUp: 'UP',
  ArrowDown: 'DOWN',
  ArrowLeft: 'LEFT',
  ArrowRight: 'RIGHT',
  w: 'UP',
  s: 'DOWN',
  a: 'LEFT',
  d: 'RIGHT',
}

interface UseKeyboardResult {
  direction: Direction
  resetDirection: () => void
}

/**
 * 키보드 방향 입력 관리 훅
 * 화살표 키 및 WASD 입력을 처리하며 반대 방향 입력을 차단
 */
export function useKeyboard(): UseKeyboardResult {
  const [direction, setDirection] = useState<Direction>('RIGHT')

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const newDirection = KEY_MAP[e.key]
      if (!newDirection) return

      setDirection((prev) => {
        // 반대 방향 입력 무시
        if (isOppositeDirection(prev, newDirection)) {
          return prev
        }
        return newDirection
      })
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const resetDirection = () => setDirection('RIGHT')

  return { direction, resetDirection }
}
