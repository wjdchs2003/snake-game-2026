// 메인 앱 컴포넌트

import { useEffect } from 'react'
import { useGameState } from './hooks/useGameState'
import { ScoreBoard } from './components/ScoreBoard'
import { GameBoard } from './components/GameBoard'
import { useKeyboard } from './hooks/useKeyboard'

/**
 * 스네이크 게임 앱 컴포넌트
 * 단일 게임 상태를 하위 컴포넌트에 전달
 */
function App() {
  const gameState = useGameState()
  const { direction } = useKeyboard()

  // 키보드 방향을 게임 상태에 전달
  useEffect(() => {
    gameState.changeDirection(direction)
  }, [direction, gameState.changeDirection])

  // 방향키 입력으로 IDLE 상태에서 게임 시작
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const gameKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd']
      if (gameKeys.includes(e.key) && gameState.status === 'IDLE') {
        gameState.startGame()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [gameState.status, gameState.startGame])

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#030712',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <h1 style={{
        color: '#4ade80',
        fontFamily: 'monospace',
        fontSize: '28px',
        fontWeight: 'bold',
        marginBottom: '16px',
        letterSpacing: '2px',
      }}>
        SNAKE GAME
      </h1>

      <ScoreBoard
        score={gameState.score}
        highScore={gameState.highScore}
        level={gameState.level}
      />

      <div style={{ marginTop: '16px' }}>
        <GameBoard
          snake={gameState.snake}
          food={gameState.food}
          score={gameState.score}
          highScore={gameState.highScore}
          status={gameState.status}
          onRestart={gameState.resetGame}
        />
      </div>
    </div>
  )
}

export default App
