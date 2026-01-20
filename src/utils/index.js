// 除一万保留两位小数
export function wanToFixed(num, to = 2) {
  if (num === null || num === undefined) return '-'
  num = Number(num)
  if (isNaN(num)) return '-'
  num /= 10000
  return num.toFixed(to)
}

export function toFixed(num, to = 2, dep = '-') {
  num = parseFloat(num)
  if (isNaN(num)) {
    return dep
  }
  return num.toFixed(to)
}

export function createDataZoomSliceByLength(timeSlice, length) {
  return [timeSlice.length > length + 1 ? timeSlice.length - length + 1 : 0, timeSlice.length]
}

export function sortMethod(prop) {
  return (a, b) => parseFloat(a[prop] || 0) - parseFloat(b[prop] || 0)
}

export function formatter(r, c, v) {
  return toFixed(v)
}

/* 获取年 */
export function getYear(value) {
  if (value) {
    const str = `${value}`
    return str.substring(0, 4)
  }
  return value || '-'
}

// 获取月
export function getMonth(value) {
  if (value) {
    const str = `${value}`
    return str.substring(4, 6)
  }
  return value || '-'
}

export function toFixed2(num, to = 2, dep = '/') {
  if (num === null || num === undefined) return dep
  num = Number(num || 0)
  return num.toFixed(to)
}

/**
 * 下载
 * @param {string} link
 */
export function openLink (link, download = "") {

}

/**
 * 修改富文本ip改成域名
 */
// 转义正则特殊字符的辅助函数[6](@ref)
const escapeRegExp = (string) => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
export const tinyceImgModify = (protoData, url1, url2) => {
  if (typeof protoData !== 'string') return protoData
  // 创建全局匹配的正则表达式[1,5](@ref)
  const pattern = new RegExp(escapeRegExp(url1), 'g')
  // 执行全局替换[2,4](@ref)
  return protoData.replace(pattern, url2)
}
