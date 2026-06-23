// 점수판 컴포넌트

interface ScoreBoardProps {
  score: number
  highScore: number
  level: number
}

/**
 * 게임 점수판 컴포넌트
 * 현재 점수, 최고 점수, 레벨을 표시
 */
export function ScoreBoard({ score, highScore, level }: ScoreBoardProps) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-around',
      width: '400px',
      padding: '12px 0',
      color: '#f9fafb',
      fontFamily: 'monospace',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '12px', color: '#9ca3af' }}>점수</div>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4ade80' }}>{score}</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '12px', color: '#9ca3af' }}>최고 점수</div>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#facc15' }}>{highScore}</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '12px', color: '#9ca3af' }}>레벨</div>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#60a5fa' }}>{level}</div>
      </div>
    </div>
  )
}
