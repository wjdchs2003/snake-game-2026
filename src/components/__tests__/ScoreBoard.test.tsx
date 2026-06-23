// 점수판 컴포넌트 테스트

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ScoreBoard } from '../ScoreBoard'

describe('ScoreBoard', () => {
  it('현재 점수를 표시', () => {
    render(<ScoreBoard score={150} highScore={300} level={3} />)
    expect(screen.getByText('150')).toBeDefined()
  })

  it('최고 점수를 표시', () => {
    render(<ScoreBoard score={150} highScore={300} level={3} />)
    expect(screen.getByText('300')).toBeDefined()
  })

  it('현재 레벨을 표시', () => {
    render(<ScoreBoard score={150} highScore={300} level={3} />)
    expect(screen.getByText('3')).toBeDefined()
  })

  it('점수 0으로 렌더링', () => {
    render(<ScoreBoard score={0} highScore={0} level={1} />)
    const zeros = screen.getAllByText('0')
    expect(zeros.length).toBeGreaterThanOrEqual(2) // score와 highScore 모두 0
  })

  it('점수 라벨이 표시됨', () => {
    render(<ScoreBoard score={0} highScore={0} level={1} />)
    // "점수"는 "점수"와 "최고 점수" 두 곳에 있을 수 있음
    const scoreLabels = screen.getAllByText(/점수/i)
    expect(scoreLabels.length).toBeGreaterThanOrEqual(1)
  })

  it('최고 점수 라벨이 표시됨', () => {
    render(<ScoreBoard score={0} highScore={0} level={1} />)
    expect(screen.getByText('최고 점수')).toBeDefined()
  })

  it('레벨 라벨이 표시됨', () => {
    render(<ScoreBoard score={0} highScore={0} level={1} />)
    expect(screen.getByText(/레벨/i)).toBeDefined()
  })
})
