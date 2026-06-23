// 점수 계산 유틸리티 테스트

import { describe, it, expect } from 'vitest'
import { calculateScore, getLevelByScore, getSpeedByLevel } from '../scoring'

describe('calculateScore', () => {
  it('현재 점수에 SCORE_PER_FOOD(10)를 더한 값 반환', () => {
    expect(calculateScore(0, 1)).toBe(10)
  })

  it('여러 번 음식을 먹으면 누적 점수 반환', () => {
    expect(calculateScore(10, 1)).toBe(20)
    expect(calculateScore(50, 1)).toBe(60)
  })

  it('점수가 0에서 시작하고 음식 1개 먹으면 10점', () => {
    expect(calculateScore(0, 1)).toBe(10)
  })

  it('foodEaten 파라미터가 1일 때 항상 SCORE_PER_FOOD 추가', () => {
    expect(calculateScore(100, 1)).toBe(110)
    expect(calculateScore(200, 1)).toBe(210)
  })
})

describe('getLevelByScore', () => {
  it('점수 0~29는 레벨 1', () => {
    expect(getLevelByScore(0)).toBe(1)
    expect(getLevelByScore(29)).toBe(1)
  })

  it('점수 30~69는 레벨 2', () => {
    expect(getLevelByScore(30)).toBe(2)
    expect(getLevelByScore(69)).toBe(2)
  })

  it('점수 70~119는 레벨 3', () => {
    expect(getLevelByScore(70)).toBe(3)
    expect(getLevelByScore(119)).toBe(3)
  })

  it('점수 120~179는 레벨 4', () => {
    expect(getLevelByScore(120)).toBe(4)
    expect(getLevelByScore(179)).toBe(4)
  })

  it('점수 180 이상은 레벨 5', () => {
    expect(getLevelByScore(180)).toBe(5)
    expect(getLevelByScore(999)).toBe(5)
  })
})

describe('getSpeedByLevel', () => {
  it('레벨 1은 100ms', () => {
    expect(getSpeedByLevel(1)).toBe(100)
  })

  it('레벨 2는 90ms', () => {
    expect(getSpeedByLevel(2)).toBe(90)
  })

  it('레벨 3은 80ms', () => {
    expect(getSpeedByLevel(3)).toBe(80)
  })

  it('레벨 4는 70ms', () => {
    expect(getSpeedByLevel(4)).toBe(70)
  })

  it('레벨 5는 60ms', () => {
    expect(getSpeedByLevel(5)).toBe(60)
  })
})
