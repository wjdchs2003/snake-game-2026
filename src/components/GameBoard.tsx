// 게임 보드 컴포넌트 - HTML5 Canvas 렌더링

import { useRef, useEffect, useCallback } from 'react'
import type { Position, GameStatus } from '../types/game'
import {
  CANVAS_SIZE,
  CELL_SIZE,
  GRID_SIZE,
} from '../constants/game'
import {
  BG_COLOR,
  GRID_COLOR,
  SNAKE_HEAD_COLOR,
  SNAKE_BODY_COLOR,
  FOOD_COLOR,
} from '../constants/colors'
import { GameOverModal } from './GameOverModal'

interface GameBoardProps {
  snake: Position[]
  food: Position | null
  score: number
  highScore: number
  status: GameStatus
  onRestart: () => void
}

/**
 * 격자 선 그리기
 */
function drawGrid(ctx: CanvasRenderingContext2D): void {
  ctx.strokeStyle = GRID_COLOR
  ctx.lineWidth = 0.5

  for (let i = 0; i <= GRID_SIZE; i++) {
    const pos = i * CELL_SIZE
    // 세로 선
    ctx.beginPath()
    ctx.moveTo(pos, 0)
    ctx.lineTo(pos, CANVAS_SIZE)
    ctx.stroke()
    // 가로 선
    ctx.beginPath()
    ctx.moveTo(0, pos)
    ctx.lineTo(CANVAS_SIZE, pos)
    ctx.stroke()
  }
}

/**
 * 뱀 그리기
 */
function drawSnake(ctx: CanvasRenderingContext2D, snake: Position[]): void {
  snake.forEach((segment, index) => {
    // 머리는 다른 색상
    ctx.fillStyle = index === 0 ? SNAKE_HEAD_COLOR : SNAKE_BODY_COLOR
    // 셀 내부에 1px 여백으로 가시성 향상
    ctx.fillRect(
      segment.x * CELL_SIZE + 1,
      segment.y * CELL_SIZE + 1,
      CELL_SIZE - 2,
      CELL_SIZE - 2
    )
  })
}

/**
 * 음식 그리기 (원형)
 */
function drawFood(ctx: CanvasRenderingContext2D, food: Position): void {
  const centerX = food.x * CELL_SIZE + CELL_SIZE / 2
  const centerY = food.y * CELL_SIZE + CELL_SIZE / 2
  const radius = CELL_SIZE / 2 - 2

  ctx.fillStyle = FOOD_COLOR
  ctx.beginPath()
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
  ctx.fill()
}

/**
 * 게임 보드 컴포넌트
 * Canvas에 게임 상태를 렌더링
 */
export function GameBoard({ snake, food, score, highScore, status, onRestart }: GameBoardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // 캔버스 렌더링
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // 배경 초기화
    ctx.fillStyle = BG_COLOR
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)

    // 격자 그리기
    drawGrid(ctx)

    // 뱀 그리기
    drawSnake(ctx, snake)

    // 음식 그리기
    if (food) {
      drawFood(ctx, food)
    }

    // IDLE 상태: 시작 안내 메시지
    if (status === 'IDLE') {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.6)'
      ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)

      ctx.fillStyle = '#f9fafb'
      ctx.font = 'bold 20px monospace'
      ctx.textAlign = 'center'
      ctx.fillText('아무 방향키나 눌러서 시작', CANVAS_SIZE / 2, CANVAS_SIZE / 2)
      ctx.font = '14px monospace'
      ctx.fillStyle = '#9ca3af'
      ctx.fillText('방향키 또는 WASD', CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 30)
    }
  }, [snake, food, status])

  // 게임 상태가 변경될 때마다 캔버스 업데이트
  useEffect(() => {
    renderCanvas()
  }, [renderCanvas])

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        style={{
          border: '2px solid #374151',
          borderRadius: '4px',
          display: 'block',
        }}
      />
      {status === 'GAME_OVER' && (
        <GameOverModal
          finalScore={score}
          highScore={highScore}
          onRestart={onRestart}
        />
      )}
    </div>
  )
}
