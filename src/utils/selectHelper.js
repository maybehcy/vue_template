/**
 * 获取下拉框选择的实际值
 * 兼容处理 Element Plus el-select 在某些情况下返回对象的问题
 * @param {*} value - 下拉框绑定的值，可能是对象(Proxy)或字符串
 * @returns {string} - 提取后的实际值
 */
export const getActualValue = (value) => {
  // 如果是对象，尝试提取 value 或 label 属性
  if (typeof value === 'object' && value !== null) {
    return value.value ?? value.label ?? ''
  }
  // 如果是字符串或其他基本类型，直接返回
  return value
}

/**
 * 获取用于API请求的实际值
 * 如果选中的是"全部"，则返回空字符串
 * @param {*} value - 下拉框绑定的值
 * @param {string} allLabel - "全部"的标签文本，默认为"全部"
 * @returns {string} - 用于API请求的值
 */
export const getApiValue = (value, allLabel = '全部') => {
  const actualValue = getActualValue(value)
  return actualValue === allLabel ? '' : actualValue
}
