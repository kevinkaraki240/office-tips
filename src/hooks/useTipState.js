import { useSyncExternalStore } from 'react'
import { TIPS } from '../data/tips'

const KEY = 'tipState'
const EMPTY = { fav: [], known: [] }

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY))
    return {
      fav: Array.isArray(raw?.fav) ? raw.fav : [],
      known: Array.isArray(raw?.known) ? raw.known : [],
    }
  } catch {
    return EMPTY
  }
}

let state = load()
const listeners = new Set()

function emit() {
  listeners.forEach((l) => l())
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // trình duyệt chặn lưu trữ: vẫn dùng được trong phiên này
  }
  emit()
}

function toggle(list, id) {
  const has = state[list].includes(id)
  state = {
    ...state,
    [list]: has ? state[list].filter((x) => x !== id) : [...state[list], id],
  }
  save()
}

function subscribe(listener) {
  listeners.add(listener)

  // Đồng bộ khi bạn mở site ở tab khác và thay đổi
  function onStorage(e) {
    if (e.key === KEY) {
      state = load()
      emit()
    }
  }
  window.addEventListener('storage', onStorage)

  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export function useTipState() {
  const s = useSyncExternalStore(subscribe, () => state)
  return {
    favorites: s.fav,
    known: s.known,
    isFav: (id) => s.fav.includes(id),
    isKnown: (id) => s.known.includes(id),
    toggleFav: (id) => toggle('fav', id),
    toggleKnown: (id) => toggle('known', id),
  }
  
}
// Xuất dữ liệu thành chuỗi JSON để người dùng tải về
export function exportData() {
  return JSON.stringify(
    { app: 'meo-office', version: 1, fav: state.fav, known: state.known },
    null,
    2
  )
}

// Nhập dữ liệu từ chuỗi JSON. Ném lỗi nếu file không hợp lệ.
export function importData(text) {
  const data = JSON.parse(text)
  if (data?.app !== 'meo-office' || !Array.isArray(data.fav) || !Array.isArray(data.known)) {
    throw new Error('File sao lưu không hợp lệ')
  }
  // Chỉ giữ lại id mẹo hiện có, bỏ mọi giá trị lạ
  const valid = new Set(TIPS.map((t) => t.id))
  state = {
    fav: data.fav.filter((id) => valid.has(id)),
    known: data.known.filter((id) => valid.has(id)),
  }
  save()
}