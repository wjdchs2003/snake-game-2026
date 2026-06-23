// 점수 계산 유틸리티 함수

import { SCORE_PER_FOOD } from '../constants/game'
import { LEVEL_THRESHOLDS, LEVEL_SPEEDS } from '../constants/levels'

/**
 * 점수 계산
 * 현재 점수에 음식 1개당 SCORE_PER_FOOD 추가
 */
export function calculateScore(current: number, _foodEaten: number): number {
  return current + SCORE_PER_FOOD
}

/**
 * 점수에 따른 레벨 계산
 * LEVEL_THRESHOLDS 기준으로 1~5 레벨 반환
 */
export function getLevelByScore(score: number): number {
  // 임계값을 역순으로 확인하여 해당 레벨 반환
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (score >= LEVEL_THRESHOLDS[i]) {
      return i + 1
    }
  }
  return 1
}

/**
 * 레벨에 따른 게임 속도 반환 (밀리초)
 * LEVEL_SPEEDS 배열에서 해당 레벨 속도 반환
 */
export function getSpeedByLevel(level: number): number {
  // 레벨은 1부터 시작하므로 인덱스는 level-1
  const index = Math.max(0, Math.min(level - 1, LEVEL_SPEEDS.length - 1))
  return LEVEL_SPEEDS[index]
}
