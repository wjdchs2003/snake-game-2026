// 게임 로직 유틸리티 함수

import type { Position, Direction } from '../types/game'

/**
 * 다음 머리 위치 계산
 * 현재 머리 위치와 방향으로 다음 위치 반환
 */
export function getNextHeadPosition(head: Position, direction: Direction): Position {
  switch (direction) {
    case 'UP':
      return { x: head.x, y: head.y - 1 }
    case 'DOWN':
      return { x: head.x, y: head.y + 1 }
    case 'LEFT':
      return { x: head.x - 1, y: head.y }
    case 'RIGHT':
      return { x: head.x + 1, y: head.y }
  }
}

/**
 * 반대 방향 확인
 * 현재 방향과 다음 방향이 반대이면 true 반환
 */
export function isOppositeDirection(current: Direction, next: Direction): boolean {
  return (
    (current === 'UP' && next === 'DOWN') ||
    (current === 'DOWN' && next === 'UP') ||
    (current === 'LEFT' && next === 'RIGHT') ||
    (current === 'RIGHT' && next === 'LEFT')
  )
}

/**
 * 음식 위치 생성
 * 뱀이 없는 빈 셀 목록에서 임의 선택 (무한 루프 방지)
 * 빈 셀이 없으면 null 반환
 */
export function generateFood(snake: Position[], gridSize: number): Position | null {
  // 뱀 위치를 Set으로 변환하여 빠른 검색
  const snakeSet = new Set(snake.map((s) => `${s.x},${s.y}`))

  // 빈 셀 목록 계산
  const emptyCells: Position[] = []
  for (let x = 0; x < gridSize; x++) {
    for (let y = 0; y < gridSize; y++) {
      if (!snakeSet.has(`${x},${y}`)) {
        emptyCells.push({ x, y })
      }
    }
  }

  // 빈 셀이 없으면 null 반환
  if (emptyCells.length === 0) {
    return null
  }

  // 임의의 빈 셀 선택
  const randomIndex = Math.floor(Math.random() * emptyCells.length)
  return emptyCells[randomIndex]
}
