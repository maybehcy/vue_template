// 合并对象
export function merge(source, other) {
    if (!isObject(source) || !isObject(other)) {
        return other === undefined ? source : other
    }
    if (
        (Array.isArray(source) && Array.isArray(other)) ||
        (typeof source === 'function' && typeof other === 'function')
    ) {
        // 如果都是数组，直接用other数组替换source数组
        return other
    }
    return Object.keys({
        ...source,
        ...other
    }).reduce(
        (acc, key) => {
            acc[key] = merge(source[key], other[key])
            return acc
        },
        Array.isArray(source) ? [] : {}
    )
}

// 保留小数，value 格式化
export function toFixed(num, to = 2) {
    if (num === null || num === undefined) return '-'
    num = Number(num)
    if (Number.isNaN(num)) return '-'
    return num.toFixed(to)
}

// 万转亿，vlaue 格式化
export function wanToFixed(num, to = 2) {
    if (num === null || num === undefined) return '-'
    num = Number(num)
    if (Number.isNaN(num)) return '-'
    num /= 10000
    return num.toFixed(to)
}

function isObject(value) {
    const type = typeof value
    return value !== null && (type === 'object' || type === 'function')
}