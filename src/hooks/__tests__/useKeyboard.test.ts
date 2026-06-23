// 키보드 입력 훅 테스트

import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useKeyboard } from '../useKeyboard'

describe('useKeyboard', () => {
  beforeEach(() => {
    // 이벤트 리스너가 clean한 상태에서 시작
  })

  afterEach(() => {
    // 각 테스트 후 키보드 이벤트 정리
  })

  it('초기 방향은 RIGHT', () => {
    const { result } = renderHook(() => useKeyboard())
    expect(result.current.direction).toBe('RIGHT')
  })

  it('ArrowUp 키 입력 시 방향이 UP으로 변경', () => {
    const { result } = renderHook(() => useKeyboard())
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }))
    })
    expect(result.current.direction).toBe('UP')
  })

  it('ArrowDown 키 입력 시 방향이 DOWN으로 변경', () => {
    const { result } = renderHook(() => useKeyboard())
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }))
    })
    expect(result.current.direction).toBe('DOWN')
  })

  it('ArrowLeft 키 입력 시 방향이 LEFT로 변경 (UP 상태에서)', () => {
    const { result } = renderHook(() => useKeyboard())
    // 먼저 UP으로 변경
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }))
    })
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
    })
    expect(result.current.direction).toBe('LEFT')
  })

  it('w 키 입력 시 방향이 UP으로 변경', () => {
    const { result } = renderHook(() => useKeyboard())
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'w' }))
    })
    expect(result.current.direction).toBe('UP')
  })

  it('s 키 입력 시 방향이 DOWN으로 변경', () => {
    const { result } = renderHook(() => useKeyboard())
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 's' }))
    })
    expect(result.current.direction).toBe('DOWN')
  })

  it('a 키 입력 시 방향이 LEFT로 변경 (UP 상태에서)', () => {
    const { result } = renderHook(() => useKeyboard())
    // 먼저 UP으로 변경
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }))
    })
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }))
    })
    expect(result.current.direction).toBe('LEFT')
  })

  it('d 키 입력 시 방향이 RIGHT로 유지', () => {
    const { result } = renderHook(() => useKeyboard())
    // 먼저 UP으로 변경 후 d를 눌러 RIGHT로
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }))
    })
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd' }))
    })
    expect(result.current.direction).toBe('RIGHT')
  })

  it('반대 방향(UP->DOWN) 입력은 무시됨', () => {
    const { result } = renderHook(() => useKeyboard())
    // 먼저 UP으로 변경
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }))
    })
    // 반대 방향 DOWN 입력 시 무시
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }))
    })
    expect(result.current.direction).toBe('UP')
  })

  it('반대 방향(RIGHT->LEFT) 입력은 무시됨', () => {
    const { result } = renderHook(() => useKeyboard())
    // 초기 방향 RIGHT에서 LEFT 입력 시 무시
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
    })
    expect(result.current.direction).toBe('RIGHT')
  })

  it('resetDirection 호출 시 방향이 RIGHT로 초기화', () => {
    const { result } = renderHook(() => useKeyboard())
    // UP으로 변경 후 리셋
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }))
    })
    expect(result.current.direction).toBe('UP')

    act(() => {
      result.current.resetDirection()
    })
    expect(result.current.direction).toBe('RIGHT')
  })
})
