import { saveAs } from 'file-saver'
import { asBlob } from 'html-docx-js-typescript'

/**
 * 导出 HTML 内容为 Word 文档
 * @param {string} content HTML 内容
 * @param {object} options 导出选项
 * @param {string} options.reportName 文件名
 * @param {string} options.dynamicStyle 动态样式（用于过滤隐藏章节）
 */
export async function exportToWord(content, options = {}) {
  const { reportName = 'document', dynamicStyle = '' } = options

  let processedContent = content

  // 处理导出时的图片尺寸问题和隐藏章节，防止 base64 图片在 Word 中过大溢出
  try {
    const parser = new DOMParser()
    const doc = parser.parseFromString(processedContent, 'text/html')

    // 移除隐藏的内容
    if (dynamicStyle) {
      const idMatches = dynamicStyle.match(/#[a-zA-Z0-9_-]+/g)
      const h1Matches = dynamicStyle.match(/\[data-h1-id="([a-zA-Z0-9_-]+)"\]/g)
      const h2Matches = dynamicStyle.match(/\[data-h2-id="([a-zA-Z0-9_-]+)"\]/g)

      if (idMatches) {
        idMatches.forEach((idSelector) => {
          const id = idSelector.substring(1)
          const el = doc.getElementById(id)
          if (el) el.remove()
        })
      }

      if (h1Matches) {
        h1Matches.forEach((attrSelector) => {
          const match = attrSelector.match(/"([^"]+)"/)
          if (match && match[1]) {
            const h1Id = match[1]
            doc.querySelectorAll(`[data-h1-id="${h1Id}"]`).forEach((el) => el.remove())
          }
        })
      }

      if (h2Matches) {
        h2Matches.forEach((attrSelector) => {
          const match = attrSelector.match(/"([^"]+)"/)
          if (match && match[1]) {
            const h2Id = match[1]
            doc.querySelectorAll(`[data-h2-id="${h2Id}"]`).forEach((el) => el.remove())
          }
        })
      }
    }

    const images = doc.getElementsByTagName('img')
    for (let i = 0; i < images.length; i++) {
      const img = images[i]
      if (img.src && img.src.startsWith('data:image')) {
        img.setAttribute('width', '600')
        img.style.width = '100%'
        img.style.height = 'auto'
        img.removeAttribute('height')
      }
    }
    processedContent = doc.body.innerHTML
      // 将 ul, ol, li 替换为 div
      .replace(/<ul/g, '<div')
      .replace(/<\/ul>/g, '</div>')
      .replace(/<ol/g, '<div')
      .replace(/<\/ol>/g, '</div>')
      .replace(/<li/g, '<div')
      .replace(/<\/li>/g, '</div>')
  } catch (e) {
    console.error('Export Word processing failed:', e)
  }

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
  <style>
    table { border-collapse: collapse; width: 100%; margin: 15px 0; border: 1px solid #dcdfe6; }
    th, td { border: 1px solid #dcdfe6; padding: 4px 8px; text-align: left; font-size: 12px; line-height: 1.4;font-weight: 400; }
    th { background-color: #f5f7fa; font-weight: bold; color: #606266; font-size: 12px; }
    tr:nth-child(even) { background-color: #fafafa; }
    ul, ol { padding-left: 1.5em; margin: 10px 0; text-indent: 0; }
    li { text-indent: 0; margin-bottom: 5px; }
    li p { text-indent: 0; margin: 0; }
    p { text-indent: 2em; margin: 0; }
  </style>
  </head><body>${processedContent}</body></html>`
  try {
    const data = await asBlob(html)
    saveAs(data, `${reportName}_${new Date().getTime()}.docx`)
    return true
  } catch (error) {
    console.error('asBlob error:', error)
    throw error
  }
}

/**
 * 处理 HTML 内容（移除隐藏章节等），用于确认采纳等场景
 * @param {string} content HTML 内容
 * @param {string} dynamicStyle 动态样式
 * @returns {string} 处理后的 HTML 内容
 */
export function processHtmlContent(content, dynamicStyle = '') {
  if (!dynamicStyle) return content

  try {
    const parser = new DOMParser()
    const doc = parser.parseFromString(content, 'text/html')

    const idMatches = dynamicStyle.match(/#[a-zA-Z0-9_-]+/g)
    const h1Matches = dynamicStyle.match(/\[data-h1-id="([a-zA-Z0-9_-]+)"\]/g)
    const h2Matches = dynamicStyle.match(/\[data-h2-id="([a-zA-Z0-9_-]+)"\]/g)

    if (idMatches) {
      idMatches.forEach((idSelector) => {
        const id = idSelector.substring(1)
        const el = doc.getElementById(id)
        if (el) el.remove()
      })
    }

    if (h1Matches) {
      h1Matches.forEach((attrSelector) => {
        const match = attrSelector.match(/"([^"]+)"/)
        if (match && match[1]) {
          const h1Id = match[1]
          doc.querySelectorAll(`[data-h1-id="${h1Id}"]`).forEach((el) => el.remove())
        }
      })
    }

    if (h2Matches) {
      h2Matches.forEach((attrSelector) => {
        const match = attrSelector.match(/"([^"]+)"/)
        if (match && match[1]) {
          const h2Id = match[1]
          doc.querySelectorAll(`[data-h2-id="${h2Id}"]`).forEach((el) => el.remove())
        }
      })
    }

    return doc.body.innerHTML
  } catch (e) {
    console.error('Process HTML content failed:', e)
    return content
  }
}
