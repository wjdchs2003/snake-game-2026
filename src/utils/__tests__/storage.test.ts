// 로컬스토리지 유틸리티 테스트

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { loadHighScore, saveHighScore } from '../storage'

describe('loadHighScore', () => {
  beforeEach(() => {
    // 각 테스트 전 localStorage 초기화
    localStorage.clear()
  })

  it('저장된 점수가 없으면 0 반환', () => {
    expect(loadHighScore()).toBe(0)
  })

  it('저장된 점수를 숫자로 반환', () => {
    localStorage.setItem('snakeHighScore', '150')
    expect(loadHighScore()).toBe(150)
  })

  it('localStorage 오류 시 0 반환', () => {
    // localStorage.getItem이 예외를 던지도록 모킹
    vi.spyOn(Storage.prototype, 'getItem').mockImplementationOnce(() => {
      throw new Error('Storage error')
    })
    expect(loadHighScore()).toBe(0)
  })
})

describe('saveHighScore', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('점수를 localStorage에 저장', () => {
    saveHighScore(200)
    expect(localStorage.getItem('snakeHighScore')).toBe('200')
  })

  it('기존 점수를 새 점수로 덮어씀', () => {
    saveHighScore(100)
    saveHighScore(200)
    expect(localStorage.getItem('snakeHighScore')).toBe('200')
  })
})
