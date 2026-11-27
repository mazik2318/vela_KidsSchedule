/**
 * Обёртка над system.storage
 * Хранит:
 *  - kids: []
 *  - schedule: массив из 7 дней
 */

import storage from '@system.storage'

const KEY_KIDS = 'kids'
const KEY_SCHEDULE = 'schedule'

// Пустые значения по умолчанию — ничего не захардкожено
const DEFAULT_KIDS = []

const DEFAULT_SCHEDULE = [
  [], // Понедельник
  [], // Вторник
  [], // Среда
  [], // Четверг
  [], // Пятница
  [], // Суббота
  []  // Воскресенье
]

function get(key) {
  return new Promise((resolve, reject) => {
    storage.get({
      key: key,
      success: (data) => resolve(data),
      fail: (data, code) => reject({ data, code })
    })
  })
}

function set(key, value) {
  return new Promise((resolve, reject) => {
    storage.set({
      key: key,
      value: value,
      success: () => resolve(),
      fail: (data, code) => reject({ data, code })
    })
  })
}

export async function loadKids() {
  try {
    const raw = await get(KEY_KIDS)
    if (raw && raw.length > 0) {
      return JSON.parse(raw)
    }
  } catch (e) {
    console.log('loadKids error', e)
  }
  // Первый запуск — пустой список
  await saveKids(DEFAULT_KIDS)
  return []
}

export async function saveKids(kids) {
  await set(KEY_KIDS, JSON.stringify(kids))
}

export async function loadSchedule() {
  try {
    const raw = await get(KEY_SCHEDULE)
    if (raw && raw.length > 0) {
      return JSON.parse(raw)
    }
  } catch (e) {
    console.log('loadSchedule error', e)
  }
  await saveSchedule(DEFAULT_SCHEDULE)
  return [[], [], [], [], [], [], []]
}

export async function saveSchedule(schedule) {
  await set(KEY_SCHEDULE, JSON.stringify(schedule))
}

export { DEFAULT_KIDS, DEFAULT_SCHEDULE }
