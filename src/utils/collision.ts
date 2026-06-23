// 충돌 감지 유틸리티 함수

import type { Position } from '../types/game'

/**
 * 벽 충돌 감지
 * 위치가 격자 범위를 벗어나면 true 반환
 */
export function isWallCollision(pos: Position, gridSize: number): boolean {
  return pos.x < 0 || pos.y < 0 || pos.x >= gridSize || pos.y >= gridSize
}

/**
 * 자기 충돌 감지
 * 머리가 몸통과 같은 위치이면 true 반환
 */
export function isSelfCollision(head: Position, body: Position[]): boolean {
  return body.some((segment) => segment.x === head.x && segment.y === head.y)
}
