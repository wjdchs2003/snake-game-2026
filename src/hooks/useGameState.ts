// 게임 상태 관리 훅

import { useReducer, useCallback, useRef } from 'react'
import type { Position, Direction, GameStatus } from '../types/game'
import { GRID_SIZE, INITIAL_SNAKE_LENGTH } from '../constants/game'
import { isWallCollision, isSelfCollision } from '../utils/collision'
import { calculateScore, getLevelByScore, getSpeedByLevel } from '../utils/scoring'
import { getNextHeadPosition, generateFood, isOppositeDirection } from '../utils/gameLogic'
import { loadHighScore, saveHighScore } from '../utils/storage'
import { useGameLoop } from './useGameLoop'

// 게임 내부 상태
interface State {
  snake: Position[]
  food: Position | null
  score: number
  level: number
  status: GameStatus
  highScore: number
  direction: Direction
  speed: number
}

// 액션 타입
type Action =
  | { type: 'START' }
  | { type: 'RESET' }
  | { type: 'CHANGE_DIRECTION'; direction: Direction }
  | { type: 'TICK' }
  | { type: 'GAME_OVER' }

/** 초기 뱀 생성 - 중앙에서 오른쪽 방향으로 배치 */
function createInitialSnake(): Position[] {
  const centerX = Math.floor(GRID_SIZE / 2)
  const centerY = Math.floor(GRID_SIZE / 2)
  const snake: Position[] = []
  for (let i = 0; i < INITIAL_SNAKE_LENGTH; i++) {
    // 머리가 오른쪽: [centerX+2, centerX+1, centerX]
    snake.push({ x: centerX + (INITIAL_SNAKE_LENGTH - 1 - i), y: centerY })
  }
  return snake
}

/** 초기 게임 상태 */
function createInitialState(): State {
  const snake = createInitialSnake()
  return {
    snake,
    food: generateFood(snake, GRID_SIZE),
    score: 0,
    level: 1,
    status: 'IDLE',
    highScore: loadHighScore(),
    direction: 'RIGHT',
    speed: getSpeedByLevel(1),
  }
}

/** 게임 상태 리듀서 */
function gameReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'START':
      return { ...state, status: 'PLAYING' }

    case 'RESET': {
      const snake = createInitialSnake()
      return {
        ...createInitialState(),
        highScore: state.highScore, // 최고 점수 유지
        snake,
        food: generateFood(snake, GRID_SIZE),
        status: 'IDLE',
      }
    }

    case 'CHANGE_DIRECTION': {
      // 반대 방향 입력 무시
      if (isOppositeDirection(state.direction, action.direction)) {
        return state
      }
      return { ...state, direction: action.direction }
    }

    case 'TICK': {
      if (state.status !== 'PLAYING') return state

      const head = state.snake[0]
      const nextHead = getNextHeadPosition(head, state.direction)

      // 벽 충돌 확인
      if (isWallCollision(nextHead, GRID_SIZE)) {
        const newHighScore = Math.max(state.highScore, state.score)
        saveHighScore(newHighScore)
        return { ...state, status: 'GAME_OVER', highScore: newHighScore }
      }

      // 자기 충돌 확인 (꼬리 제거 후 비교)
      const bodyWithoutTail = state.snake.slice(0, -1)
      if (isSelfCollision(nextHead, bodyWithoutTail)) {
        const newHighScore = Math.max(state.highScore, state.score)
        saveHighScore(newHighScore)
        return { ...state, status: 'GAME_OVER', highScore: newHighScore }
      }

      // 음식 충돌 확인
      const ateFood =
        state.food !== null &&
        nextHead.x === state.food.x &&
        nextHead.y === state.food.y

      let newSnake: Position[]
      let newFood: Position | null
      let newScore: number
      let newLevel: number
      let newSpeed: number

      if (ateFood) {
        // 음식 먹음: 뱀 성장
        newSnake = [nextHead, ...state.snake]
        newScore = calculateScore(state.score, 1)
        newLevel = getLevelByScore(newScore)
        newSpeed = getSpeedByLevel(newLevel)
        newFood = generateFood(newSnake, GRID_SIZE)
      } else {
        // 정상 이동: 머리 추가, 꼬리 제거
        newSnake = [nextHead, ...state.snake.slice(0, -1)]
        newScore = state.score
        newLevel = state.level
        newSpeed = state.speed
        newFood = state.food
      }

      return {
        ...state,
        snake: newSnake,
        food: newFood,
        score: newScore,
        level: newLevel,
        speed: newSpeed,
      }
    }

    case 'GAME_OVER': {
      const newHighScore = Math.max(state.highScore, state.score)
      saveHighScore(newHighScore)
      return { ...state, status: 'GAME_OVER', highScore: newHighScore }
    }

    default:
      return state
  }
}

export interface GameStateResult {
  snake: Position[]
  food: Position | null
  score: number
  level: number
  status: GameStatus
  highScore: number
  direction: Direction
  speed: number
  startGame: () => void
  resetGame: () => void
  changeDirection: (newDirection: Direction) => void
}

/**
 * 게임 전체 상태 관리 훅
 * useReducer 패턴으로 상태 변경 로직 집중 관리
 */
export function useGameState(): GameStateResult {
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialState)

  // dispatch 참조를 ref로 유지 (안정적인 함수 참조)
  const dispatchRef = useRef(dispatch)
  dispatchRef.current = dispatch

  // 매 tick 처리
  const tick = useCallback(() => {
    dispatchRef.current({ type: 'TICK' })
  }, [])

  // 게임 루프 - PLAYING 상태에서만 활성화
  useGameLoop(tick, state.speed, state.status === 'PLAYING')

  const startGame = useCallback(() => {
    dispatch({ type: 'START' })
  }, [])

  const resetGame = useCallback(() => {
    dispatch({ type: 'RESET' })
  }, [])

  const changeDirection = useCallback((newDirection: Direction) => {
    dispatch({ type: 'CHANGE_DIRECTION', direction: newDirection })
  }, [])

  return {
    snake: state.snake,
    food: state.food,
    score: state.score,
    level: state.level,
    status: state.status,
    highScore: state.highScore,
    direction: state.direction,
    speed: state.speed,
    startGame,
    resetGame,
    changeDirection,
  }
}
