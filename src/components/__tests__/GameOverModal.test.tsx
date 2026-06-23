// 게임 오버 모달 컴포넌트 테스트

import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GameOverModal } from '../GameOverModal'

describe('GameOverModal', () => {
  it('게임 오버 텍스트를 표시', () => {
    render(
      <GameOverModal
        finalScore={100}
        highScore={200}
        onRestart={vi.fn()}
      />
    )
    expect(screen.getByText('게임 오버')).toBeDefined()
  })

  it('최종 점수를 표시', () => {
    render(
      <GameOverModal
        finalScore={150}
        highScore={200}
        onRestart={vi.fn()}
      />
    )
    expect(screen.getByText('150')).toBeDefined()
  })

  it('최고 점수를 표시', () => {
    render(
      <GameOverModal
        finalScore={150}
        highScore={200}
        onRestart={vi.fn()}
      />
    )
    expect(screen.getByText('200')).toBeDefined()
  })

  it('다시 시작 버튼이 표시됨', () => {
    render(
      <GameOverModal
        finalScore={100}
        highScore={200}
        onRestart={vi.fn()}
      />
    )
    expect(screen.getByRole('button')).toBeDefined()
  })

  it('다시 시작 버튼 클릭 시 onRestart 호출', async () => {
    const onRestart = vi.fn()
    render(
      <GameOverModal
        finalScore={100}
        highScore={200}
        onRestart={onRestart}
      />
    )

    const button = screen.getByRole('button')
    await userEvent.click(button)
    expect(onRestart).toHaveBeenCalledTimes(1)
  })
})
