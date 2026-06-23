// 로컬스토리지 유틸리티 함수

import { HIGH_SCORE_KEY } from '../constants/game'

/**
 * 최고 점수 불러오기
 * localStorage 오류 시 0 반환
 */
export function loadHighScore(): number {
  try {
    const stored = localStorage.getItem(HIGH_SCORE_KEY)
    if (stored === null) return 0
    const parsed = parseInt(stored, 10)
    return isNaN(parsed) ? 0 : parsed
  } catch {
    return 0
  }
}

/**
 * 최고 점수 저장
 * localStorage 오류는 무시
 */
export function saveHighScore(score: number): void {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, String(score))
  } catch {
    // 저장 실패 시 무시
  }
}
