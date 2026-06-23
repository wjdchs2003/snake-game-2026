// 게임에서 사용하는 타입 정의

/** 격자 위치 */
export interface Position {
  x: number
  y: number
}

/** 방향 열거형 */
export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'

/** 게임 상태 열거형 */
export type GameStatus = 'IDLE' | 'PLAYING' | 'GAME_OVER'

/** 음식 위치 (Position의 별칭) */
export type Food = Position

/** 전체 게임 상태 */
export interface GameState {
  snake: Position[]
  food: Food | null
  score: number
  level: number
  status: GameStatus
  highScore: number
  direction: Direction
}
