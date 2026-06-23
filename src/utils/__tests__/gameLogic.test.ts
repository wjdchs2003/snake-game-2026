// 게임 로직 유틸리티 테스트

import { describe, it, expect } from 'vitest'
import {
  getNextHeadPosition,
  isOppositeDirection,
  generateFood,
} from '../gameLogic'

describe('getNextHeadPosition', () => {
  it('UP 방향이면 y가 1 감소', () => {
    expect(getNextHeadPosition({ x: 5, y: 5 }, 'UP')).toEqual({ x: 5, y: 4 })
  })

  it('DOWN 방향이면 y가 1 증가', () => {
    expect(getNextHeadPosition({ x: 5, y: 5 }, 'DOWN')).toEqual({ x: 5, y: 6 })
  })

  it('LEFT 방향이면 x가 1 감소', () => {
    expect(getNextHeadPosition({ x: 5, y: 5 }, 'LEFT')).toEqual({ x: 4, y: 5 })
  })

  it('RIGHT 방향이면 x가 1 증가', () => {
    expect(getNextHeadPosition({ x: 5, y: 5 }, 'RIGHT')).toEqual({ x: 6, y: 5 })
  })

  it('경계에서 이동해도 올바른 다음 위치 반환', () => {
    expect(getNextHeadPosition({ x: 0, y: 0 }, 'UP')).toEqual({ x: 0, y: -1 })
    expect(getNextHeadPosition({ x: 0, y: 0 }, 'LEFT')).toEqual({ x: -1, y: 0 })
  })
})

describe('isOppositeDirection', () => {
  it('UP과 DOWN은 반대 방향', () => {
    expect(isOppositeDirection('UP', 'DOWN')).toBe(true)
    expect(isOppositeDirection('DOWN', 'UP')).toBe(true)
  })

  it('LEFT와 RIGHT는 반대 방향', () => {
    expect(isOppositeDirection('LEFT', 'RIGHT')).toBe(true)
    expect(isOppositeDirection('RIGHT', 'LEFT')).toBe(true)
  })

  it('같은 방향은 반대 방향이 아님', () => {
    expect(isOppositeDirection('UP', 'UP')).toBe(false)
    expect(isOppositeDirection('DOWN', 'DOWN')).toBe(false)
    expect(isOppositeDirection('LEFT', 'LEFT')).toBe(false)
    expect(isOppositeDirection('RIGHT', 'RIGHT')).toBe(false)
  })

  it('수직과 수평 방향은 반대 방향이 아님', () => {
    expect(isOppositeDirection('UP', 'LEFT')).toBe(false)
    expect(isOppositeDirection('UP', 'RIGHT')).toBe(false)
    expect(isOppositeDirection('DOWN', 'LEFT')).toBe(false)
    expect(isOppositeDirection('DOWN', 'RIGHT')).toBe(false)
  })
})

describe('generateFood', () => {
  it('뱀이 없으면 격자 내 임의의 위치 반환', () => {
    const food = generateFood([], 20)
    expect(food).not.toBeNull()
    if (food) {
      expect(food.x).toBeGreaterThanOrEqual(0)
      expect(food.x).toBeLessThan(20)
      expect(food.y).toBeGreaterThanOrEqual(0)
      expect(food.y).toBeLessThan(20)
    }
  })

  it('뱀 위에는 음식이 생성되지 않음', () => {
    // 격자 전체를 뱀으로 채운 경우 null 반환
    const fullSnake = []
    for (let x = 0; x < 20; x++) {
      for (let y = 0; y < 20; y++) {
        fullSnake.push({ x, y })
      }
    }
    const food = generateFood(fullSnake, 20)
    expect(food).toBeNull()
  })

  it('생성된 음식은 뱀의 위치와 겹치지 않음', () => {
    const snake = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
    ]
    // 100번 반복하여 뱀과 겹치지 않음을 확인
    for (let i = 0; i < 100; i++) {
      const food = generateFood(snake, 20)
      if (food) {
        const overlaps = snake.some((s) => s.x === food.x && s.y === food.y)
        expect(overlaps).toBe(false)
      }
    }
  })
})
