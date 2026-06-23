// 충돌 감지 유틸리티 테스트

import { describe, it, expect } from 'vitest'
import { isWallCollision, isSelfCollision } from '../collision'

describe('isWallCollision', () => {
  const GRID_SIZE = 20

  it('격자 범위 내의 위치는 충돌 없음', () => {
    expect(isWallCollision({ x: 0, y: 0 }, GRID_SIZE)).toBe(false)
    expect(isWallCollision({ x: 10, y: 10 }, GRID_SIZE)).toBe(false)
    expect(isWallCollision({ x: 19, y: 19 }, GRID_SIZE)).toBe(false)
  })

  it('x가 음수이면 벽 충돌', () => {
    expect(isWallCollision({ x: -1, y: 5 }, GRID_SIZE)).toBe(true)
  })

  it('y가 음수이면 벽 충돌', () => {
    expect(isWallCollision({ x: 5, y: -1 }, GRID_SIZE)).toBe(true)
  })

  it('x가 gridSize 이상이면 벽 충돌', () => {
    expect(isWallCollision({ x: 20, y: 5 }, GRID_SIZE)).toBe(true)
    expect(isWallCollision({ x: 21, y: 5 }, GRID_SIZE)).toBe(true)
  })

  it('y가 gridSize 이상이면 벽 충돌', () => {
    expect(isWallCollision({ x: 5, y: 20 }, GRID_SIZE)).toBe(true)
    expect(isWallCollision({ x: 5, y: 25 }, GRID_SIZE)).toBe(true)
  })

  it('경계 좌표(0, gridSize-1)는 충돌 없음', () => {
    expect(isWallCollision({ x: 0, y: 0 }, GRID_SIZE)).toBe(false)
    expect(isWallCollision({ x: 19, y: 0 }, GRID_SIZE)).toBe(false)
    expect(isWallCollision({ x: 0, y: 19 }, GRID_SIZE)).toBe(false)
    expect(isWallCollision({ x: 19, y: 19 }, GRID_SIZE)).toBe(false)
  })
})

describe('isSelfCollision', () => {
  it('머리가 몸통과 겹치지 않으면 충돌 없음', () => {
    const head = { x: 5, y: 5 }
    const body = [{ x: 4, y: 5 }, { x: 3, y: 5 }]
    expect(isSelfCollision(head, body)).toBe(false)
  })

  it('머리가 몸통 첫 번째 요소와 겹치면 충돌', () => {
    const head = { x: 4, y: 5 }
    const body = [{ x: 4, y: 5 }, { x: 3, y: 5 }]
    expect(isSelfCollision(head, body)).toBe(true)
  })

  it('머리가 몸통 중간 요소와 겹치면 충돌', () => {
    const head = { x: 3, y: 5 }
    const body = [{ x: 4, y: 5 }, { x: 3, y: 5 }, { x: 2, y: 5 }]
    expect(isSelfCollision(head, body)).toBe(true)
  })

  it('몸통이 비어있으면 충돌 없음', () => {
    const head = { x: 5, y: 5 }
    expect(isSelfCollision(head, [])).toBe(false)
  })
})
