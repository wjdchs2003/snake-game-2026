// 게임 기본 상수 정의

/** 격자 크기 (가로/세로 셀 수) */
export const GRID_SIZE = 20

/** 캔버스 크기 (픽셀) */
export const CANVAS_SIZE = 400

/** 셀 크기 (픽셀) */
export const CELL_SIZE = CANVAS_SIZE / GRID_SIZE // 20px

/** 음식 먹을 때 획득 점수 */
export const SCORE_PER_FOOD = 10

/** 초기 뱀 길이 */
export const INITIAL_SNAKE_LENGTH = 3

/** 최고 점수 로컬스토리지 키 */
export const HIGH_SCORE_KEY = 'snakeHighScore'
