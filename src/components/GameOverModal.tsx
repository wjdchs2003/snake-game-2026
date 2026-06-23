// 게임 오버 모달 컴포넌트

interface GameOverModalProps {
  finalScore: number
  highScore: number
  onRestart: () => void
}

/**
 * 게임 오버 시 표시되는 모달 컴포넌트
 * 최종 점수, 최고 점수, 재시작 버튼 포함
 */
export function GameOverModal({ finalScore, highScore, onRestart }: GameOverModalProps) {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      borderRadius: '4px',
    }}>
      <h2 style={{
        fontSize: '32px',
        fontWeight: 'bold',
        color: '#ef4444',
        margin: '0 0 16px 0',
        fontFamily: 'monospace',
      }}>
        게임 오버
      </h2>

      <div style={{ marginBottom: '8px', color: '#f9fafb', fontFamily: 'monospace' }}>
        <span style={{ color: '#9ca3af' }}>점수: </span>
        <span style={{ color: '#4ade80', fontWeight: 'bold', fontSize: '20px' }}>{finalScore}</span>
      </div>

      <div style={{ marginBottom: '24px', color: '#f9fafb', fontFamily: 'monospace' }}>
        <span style={{ color: '#9ca3af' }}>최고 점수: </span>
        <span style={{ color: '#facc15', fontWeight: 'bold', fontSize: '20px' }}>{highScore}</span>
      </div>

      <button
        onClick={onRestart}
        style={{
          padding: '10px 24px',
          backgroundColor: '#4ade80',
          color: '#111827',
          border: 'none',
          borderRadius: '6px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: 'pointer',
          fontFamily: 'monospace',
        }}
      >
        다시 시작
      </button>
    </div>
  )
}
