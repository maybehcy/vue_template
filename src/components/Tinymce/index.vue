<!--
* @描述: 富文本编辑器组件：
* 引用public目录下文件在路径前面添加 process.env.BASE_URL，可避免打包后找不到静态文件的问题
* process.env.BASE_URL 为 vue.config.js里面配置的 publicPath
-->
<template>
  <div class="editor-box"
    :style="{ width: typeof width === 'number' ? width + 'px' : width, height: typeof height === 'number' ? height + 'px' : height }">
    <textarea :id="tinymceId" height="700" ref="Editor">{{ editValue }}</textarea>
  </div>
</template>

<script>
// import { uploadHeadNew } from '@/api/homeSystemManagement'
import { tinyceImgModify } from '@/utils/index.js'
import { exportToWord, processHtmlContent } from '@/utils/exportWord'
import { throttle } from 'lodash'

export default {
  name: 'Tinymce',
  props: {
    value: {
      type: String,
      default: ''
    },
    height: {
      type: [Number, String],
      default: 700
    },
    width: {
      type: [Number, String],
      default: 900
    },
    reportName: {
      type: String,
      default: ''
    },
    dynamicStyle: {
      type: String,
      default: ''
    },
    ganttLoading: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      editValue: '',
      baseUrl: '',
      baseUrlYM: '',
      Editor: null,
      currentClickNode: null, // 存储当前点击的图片节点
      isExporting: false, // 是否正在导出 Word
      lastEmittedIndex: -1, // 记录上一次发送的滚动索引，防止重复发送
      tinymceId: Date.now()
      // tinymceId: uuid.v1()
    }
  },

  watch: {
    value: {
      handler(newVal, oldVal) {
        this.editValue = newVal
        const editor = tinymce.get(this.tinymceId)
        if (editor && editor.getContent() !== newVal) {
          editor.setContent(this.editValue)
        }
      },
      immediate: true
    },
    dynamicStyle: {
      handler(newVal) {
        this.applyDynamicStyle(newVal)
      },
      immediate: true
    }
  },

  mounted() {
    this.initTinymce()
  },
  beforeUnmount() {
    this.destroyTiny()
  },
  methods: {
    initTinymce() {
      const _this = this
      window.tinymce = tinymce
      tinymce.init({
        selector: `#${_this.tinymceId}`,
        language: 'zh_CN',
        plugins:
          'code print preview searchreplace autolink directionality visualblocks visualchars fullscreen image link media template codesample table charmap hr pagebreak nonbreaking anchor insertdatetime advlist lists wordcount imagetools textpattern help emoticons indent2em formatpainter importword paste', // 头部菜单工具栏
        toolbar:
          'code undo redo | cut copy paste pastetext | forecolor backcolor bold italic underline strikethrough link anchor | alignleft aligncenter alignright alignjustify outdent indent | \
                     styleselect formatselect fontselect fontsizeselect | bullist numlist blockquote subscript superscript removeformat | table image media charmap emoticons hr pagebreak insertdatetime print preview | fullscreen | indent2em lineheight formatpainter confirmAdopt exportWord',
        setup: (editor) => {
          editor.ui.registry.addButton('exportWord', {
            text: '导出Word',
            icon: 'export',
            onAction: () => {
              _this.handleExportWord()
            },
            onSetup: (api) => {
              const callback = () => {
                const isLoading = _this.ganttLoading || _this.isExporting
                api.setDisabled(isLoading)
              }
              // 监听 ganttLoading 和 isExporting 变化，实时更新按钮禁用状态
              _this.$watch('ganttLoading', callback, { immediate: true })
              _this.$watch('isExporting', callback)
              return () => { }
            }
          })
        },
        height: this.height, //编辑器高度
        min_height: typeof this.height === 'number' ? this.height : 400,
        content_style: `
          table { border-collapse: collapse; width: 100%; margin: 10px 0; border: 1px solid #dcdfe6; }
          table th, table td { border: 1px solid #dcdfe6; padding: 4px 8px; text-align: left; font-size: 12px; line-height: 1.4;font-weight: 400; }
          table th { background-color: #f5f7fa; font-weight: bold; font-size: 12px; }
          ul, ol { padding-left: 1.5em; margin: 10px 0; text-indent: 0; }
          li { text-indent: 2em; margin-bottom: 5px; }
          li p { text-indent: 2em; margin: 0; }
          p { text-indent: 2em; margin: 0; }
        `,
        branding: false,
        resize: false,
        fontsize_formats: '12px 14px 16px 18px 24px 36px 48px 56px 72px',
        toolbar_drawer: false,
        toolbar_sticky: false, // 粘性工具栏 默认false (在向下滚动网页直到不再可见编辑器时，将工具栏和菜单停靠在屏幕顶部)
        paste_data_images: true, // 默认是false的，记得要改为true才能粘贴
        media_live_embeds: true, // 启用此选项后，用户将看到可编辑区域中嵌入视频内容的实时预览，而不是占位符图像
        media_advtab: true, //
        // // 上传图片 tinymce6之后上传方法
        // images_upload_handler: function (blobInfo, progress,failFun) {
        //     new Promise((resolve, reject) => {
        //         const formData = new FormData()
        //         formData.append('file', blobInfo.blob())
        //         uploadHeadNew(formData).then((res) => {
        //             if (res.code == 200) {
        //                 let file = `${_this.baseUrl}${res.data.path}`
        //                 resolve(file)
        //                 return
        //             }else{
        //                 failFun(res.message)
        //                 return;
        //             }
        //         })
        //     })
        // },
        //粘贴图片后，自动上传
        urlconverter_callback: function (url, node, on_save, name) {
          return url
        },
        // 上传图片：该方法为工具栏上传图片
        images_upload_handler: function (blobInfo, success, failure) {
          const formData = new FormData()
          formData.append('file', blobInfo.blob())
          // uploadHeadNew(formData).then(res => {
          //   console.log('baseUrl',this.baseUrl);
          //   if (res.code == 200) {
          //     let file = `${_this.baseUrl}${res.data.path}`
          //     success(file)
          //     return
          //   } else {
          //     failure(res.message)
          //     return
          //   }
          // })
        },
        file_picker_types: 'media image',
        file_picker_callback: (callback, value, meta) => {
          console.log(meta, '**文件上传函数操作**')
          if (meta.filetype === 'media') {
            const input = document.createElement('input')
            input.setAttribute('type', 'file')
            const that = this // 为 Vue 构造函数中的 this，指向 Vue 实例对象
            input.onchange = async function () {
              const file = this.files[0] // 为 HTMLInputElement 构造函数中的 this，指向 input 实例对象
              console.log(file, '**上传视频的信息**')
              let isValid = false
              // 上传视频格式
              const isMp4 = file.type == 'video/mp4'
              // 上传视频大小控制30MB
              const isSize30 = file.size / 1024 / 1024 < 30
              console.log()
              if (!isMp4) {
                ElMessage({
                  message: '上传视频必须为MP4格式！',
                  type: 'error'
                })
              } else if (!isSize30) {
                ElMessage({
                  message: '上传视频大小不能超过30MB！',
                  type: 'error'
                })
              } else {
                isValid = true
              }
              if (isValid) {
                const formDataVideo = new FormData()
                formDataVideo.append('file', file)
                // const res = await uploadHeadNew(formDataVideo)
                // let url
                // if (res.code == 200) {
                //   url = `${_this.baseUrl}${res.data.path}`
                //   callback(url)
                // } else {
                //   ElMessage({
                //     message: res.message,
                //     type: 'error'
                //   })
                // }
              } else {
                callback()
              }
            }
            input.click()
          } else if (meta.filetype === 'image') {
            const input = document.createElement('input')
            input.setAttribute('type', 'file')
            const that = this // 为 Vue 构造函数中的 this，指向 Vue 实例对象
            input.onchange = async function () {
              const file = this.files[0] // 为 HTMLInputElement 构造函数中的 this，指向 input 实例对象
              let isValid = false
              // 上传图片格式
              const isMp4 =
                file.type == 'image/png' ||
                file.type == 'image/jpg' ||
                file.type == 'image/webp' ||
                file.type == 'image/gif' ||
                file.type == 'image/jpeg'
              if (!isMp4) {
                ElMessage({
                  message: '上传图片必须为png jpg webp gif jpeg格式！',
                  type: 'error'
                })
              } else {
                isValid = true
              }
              if (isValid) {
                const formDataVideo = new FormData()
                formDataVideo.append('file', file)
                // const res = await uploadHeadNew(formDataVideo)
                // let url
                // if (res.code == 200) {
                //   //预览-拼接临时路径
                //   // url = `${_this.baseUrl}${res.data.path}`
                //   url = `${_this.baseUrl}temp/${res.data.path}`
                //   callback(url)
                // } else {
                //   ElMessage({
                //     message: res.message,
                //     type: 'error'
                //   })
                // }
              } else {
                callback()
              }
            }
            input.click()
          }
        },
        video_template_callback: (data) => {
          return `<video width="745" height="420" controls="controls" src=${data.source} />`
        },
        init_instance_callback: function (editor) {
          const that = this
          // 初始化赋值
          editor.setContent(_this.editValue)
          // 监听输入
          editor.on('input', (e) => {
            // console.log('input');
            let content = tinyMCE.activeEditor.getContent() || ''
            _this.isChange = true
            _this.changeContent(content)
          })
          // 监听滚动
          // editor.on('Scroll', (e) => {
          //   _this.handleScroll()
          // })
          // 备用监听：某些版本可能需要监听 iframe window 的 scroll
          // editor.on('init', () => {
          //   const win = editor.getWin()
          //   if (win) {
          //     win.addEventListener('scroll', () => {
          //       _this.handleScroll()
          //     })
          //   }
          // })
          editor.on('change', (e) => {
            console.log('change')
            let content = tinyMCE.activeEditor.getContent() || ''
            console.log('tinyce富文本原始数据 => ', content)
            _this.isChange = true
            _this.$emit('changeContentHtml', content)

            if (_this.baseUrl && _this.baseUrlYM) {
              const newContent = tinyceImgModify(content, _this.baseUrl, _this.baseUrlYM)
              _this.changeContent(newContent)
            } else {
              _this.changeContent(content)
            }
          })

          // 监听点击事件，识别 ECharts 或 甘特图 图片
          editor.on('click', (e) => {
            const target = e.target
            if (target.nodeName === 'IMG') {
              if (target.getAttribute('data-option')) {
                // 记录当前点击的节点
                _this.currentClickNode = target
                const optionStr = target.getAttribute('data-option')
                _this.$emit('edit-echart', optionStr)
              } else if (target.getAttribute('data-config')) {
                // 记录当前点击的节点
                _this.currentClickNode = target
                const configStr = target.getAttribute('data-config')
                const dataStr = target.getAttribute('data-gantt-data')
                _this.$emit('edit-gantt', { configStr, dataStr })
              }
            }
          })

          _this.$emit('getContent', editor)
          _this.Editor = editor

          // 确保在初始化完成后也绑定滚动监听
          // const win = editor.getWin()
          // if (win) {
          //   win.addEventListener('scroll', () => {
          //     _this.handleScroll()
          //   })
          // }

          console.log('ID为: ' + editor.id + ' 的编辑器已初始化完成.')
        }
      })
    },
    // 确认采纳处理逻辑（暴露给外部调用）
    handleConfirmAdopt() {
      if (this.ganttLoading || this.isExporting) {
        this.$message.warning(this.ganttLoading ? '甘特图加载中，加载完才能采纳' : '正在导出中，请稍候...')
        return
      }
      if (!this.Editor) {
        this.$message.error('编辑器未就绪')
        return
      }

      let content = this.Editor.getContent()
      content = processHtmlContent(content, this.dynamicStyle)
      this.$emit('confirm', content)
      return content
    },
    // 导出 Word 处理逻辑（暴露给外部调用）
    async handleExportWord() {
      if (this.ganttLoading || this.isExporting) {
        this.$message.warning(this.ganttLoading ? '甘特图加载中，加载完才能导出' : '正在导出中，请稍候...')
        return
      }
      this.isExporting = true
      let content = this.Editor ? this.Editor.getContent() : this.editValue

      try {
        await exportToWord(content, {
          reportName: this.reportName,
          dynamicStyle: this.dynamicStyle
        })
      } catch (e) {
        console.error('Export Word failed:', e)
        this.$message.error('导出 Word 失败')
      } finally {
        this.isExporting = false
      }
    },
    // 更新当前选中的图片
    updateChartImage(base64, optionStr) {
      if (this.Editor) {
        // 先尝试获取当前选中的节点
        let selectedNode = this.Editor.selection.getNode()

        // 如果当前选中的不是我们期望的图片（比如因为弹窗导致焦点丢失，选中了body或者其他），
        // 我们尝试通过 data-option 来查找目标图片
        // 注意：这里假设我们正在编辑的是刚刚点击的那个图片，且配置没有变
        // 更严谨的做法是在点击时记录下那个节点的引用或者给它一个临时唯一ID

        if (!selectedNode || selectedNode.nodeName !== 'IMG') {
          // 如果选中丢失，尝试重新查找（这里需要父组件传递之前点击时的标识，暂且简化处理）
          // 简单方案：我们可以在点击时把当前节点存到组件实例的一个变量里
          if (this.currentClickNode && this.currentClickNode.nodeName === 'IMG') {
            selectedNode = this.currentClickNode
          }
        }

        if (selectedNode && selectedNode.nodeName === 'IMG') {
          // 使用事务包裹 DOM 操作，确保生成 undo 记录
          this.Editor.undoManager.transact(() => {
            this.Editor.dom.setAttrib(selectedNode, 'src', base64)
            this.Editor.dom.setAttrib(selectedNode, 'data-option', optionStr)

            // 手动触发 change 事件，确保 content 更新同步到父组件
            this.Editor.fire('change')
          })

          // 强制获取焦点并选中图片，防止工具栏异常
          // 使用 setTimeout 避免与弹窗关闭的焦点恢复逻辑冲突
          setTimeout(() => {
            this.Editor.focus()
            this.Editor.selection.select(selectedNode)
            this.Editor.nodeChanged()
          }, 100)
        }
      }
    },
    //销毁
    destroyTiny() {
      console.log('编辑器被销毁了')
      tinymce.get(this.tinymceId)?.destroy()
    },
    // 应用动态样式到编辑器内部
    applyDynamicStyle(css) {
      if (this.Editor) {
        const doc = this.Editor.getDoc()
        let styleTag = doc.getElementById('dynamic-chapter-styles')
        if (!styleTag) {
          styleTag = doc.createElement('style')
          styleTag.id = 'dynamic-chapter-styles'
          doc.head.appendChild(styleTag)
        }
        styleTag.innerHTML = css || ''
      } else {
        // 如果编辑器还没初始化好，等初始化完成后再应用
        setTimeout(() => {
          if (this.Editor) this.applyDynamicStyle(css)
        }, 500)
      }
    },
    // 编辑内容
    changeContent(e) {
      console.log('changeContent', e)

      if (typeof e !== 'string') {
        console.warn('changeContent received non-string:', e)
        return
      }

      // 如果内容包含 base64 图片（data:image），则直接返回内容，跳过后续的 URL 替换逻辑
      if (e && e.includes('data:image')) {
        this.$emit('changeContent', e)
        return
      }

      if (!this.baseUrlYM) {
        this.$emit('changeContent', e)
        return
      }

      let url = e.replace(new RegExp('temp/', 'g'), '')
      let regex1 = new RegExp(`${this.baseUrlYM}`, 'g')
      let regex2 = new RegExp(`" alt`, 'g')

      let str1 = url.replace(regex1, `${this.baseUrlYM}{[`)
      let str2 = str1.replace(regex2, `]}" alt`)
      this.$emit('changeContent', str2)
    },
    //设置模式
    setMode(e) {
      tinymce.get(this.tinymceId)?.setMode(e)
    },
    /**
     * 监听编辑器滚动
     */
    // handleScroll: throttle(function () {
    //   if (!this.Editor) return

    //   const doc = this.Editor.getDoc()
    //   const headers = doc.querySelectorAll('h1, h2, h3, h4, h5, h6, strong')
    //   const validHeaders = Array.from(headers).filter((header) => {
    //     const tagName = header.tagName.toLowerCase()
    //     if (tagName === 'strong') {
    //       const parent = header.parentElement
    //       if (parent && /^h[1-6]$/i.test(parent.tagName)) {
    //         return false
    //       }
    //     }
    //     return header.textContent && header.textContent.trim()
    //   })

    //   let currentIndex = -1
    //   for (let i = 0; i < validHeaders.length; i++) {
    //     const header = validHeaders[i]
    //     const rect = header.getBoundingClientRect()
    //     // 稳定性增强：使用与预览区一致的稳定阈值
    //     if (rect.top <= 120) {
    //       currentIndex = i
    //     } else {
    //       break
    //     }
    //   }

    //   // 只有当索引确实发生变化时才 emit，减少父组件负担
    //   if (currentIndex !== -1 && currentIndex !== this.lastEmittedIndex) {
    //     this.lastEmittedIndex = currentIndex
    //     this.$emit('editor-scroll', currentIndex)
    //   }
    // }, 100),
    /**
     * 滚动到指定索引的标题
     * @param {number} index - 标题索引
     */
    // scrollToHeader(index) {
    //   if (!this.Editor) return

    //   const doc = this.Editor.getDoc()
    //   const headers = doc.querySelectorAll('h1, h2, h3, h4, h5, h6, strong')
    //   const validHeaders = Array.from(headers).filter((header) => {
    //     const tagName = header.tagName.toLowerCase()
    //     if (tagName === 'strong') {
    //       const parent = header.parentElement
    //       if (parent && /^h[1-6]$/i.test(parent.tagName)) {
    //         return false
    //       }
    //     }
    //     return header.textContent && header.textContent.trim()
    //   })

    //   const target = validHeaders[index]
    //   if (target) {
    //     // 使用 editor.selection.scrollIntoView 或者原生的 scrollIntoView
    //     // 对于 iframe 内部元素，原生 scrollIntoView 通常有效
    //     target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    //   }
    // },
    // 更新甘特图图片组
    updateGanttImages(images, configStr, dataStr) {
      if (this.Editor) {
        const doc = this.Editor.getDoc()

        // 1. 识别目标图片组
        // 核心优化：只处理与当前点击节点属于同一组的图片
        let targetGroup = []
        let firstMatch = null

        if (this.currentClickNode && this.currentClickNode.nodeName === 'IMG') {
          firstMatch = this.currentClickNode
          // 向上/向下寻找连续的具有相同 data-gantt-data 的图片节点
          // 由于甘特图是分页截图，它们在 HTML 中是连续排放的

          // 找前面的兄弟节点
          let prev = firstMatch.previousElementSibling
          while (prev && prev.nodeName === 'IMG' && prev.getAttribute('data-gantt-data') === dataStr) {
            targetGroup.unshift(prev)
            prev = prev.previousElementSibling
          }

          // 加入当前节点
          targetGroup.push(firstMatch)

          // 找后面的兄弟节点
          let next = firstMatch.nextElementSibling
          while (next && next.nodeName === 'IMG' && next.getAttribute('data-gantt-data') === dataStr) {
            targetGroup.push(next)
            next = next.nextElementSibling
          }
        }

        // 如果没有精准匹配到组，则不执行操作，防止误伤
        if (targetGroup.length > 0) {
          const insertPosNode = targetGroup[0]

          this.Editor.undoManager.transact(() => {
            // 2. 创建临时书签
            const bookmark = doc.createElement('span')
            bookmark.id = 'gantt-replacement-bookmark'
            insertPosNode.parentNode.insertBefore(bookmark, insertPosNode)

            // 3. 仅删除当前这一组旧图片
            targetGroup.forEach(img => img.remove())

            // 4. 生成新图片 HTML
            let html = ''
            images.forEach((img, index) => {
              html += `<img src="${img}" alt="gantt-image" class="gantt-img" data-config="${configStr}" data-gantt-data="${dataStr}" data-index="${index}" style="width: 100%; display: block; margin: 0 auto 20px auto; cursor: pointer;" />\n`
            })

            // 5. 在书签处插入新内容
            this.Editor.selection.select(bookmark)
            this.Editor.execCommand('mceInsertContent', false, html)

            // 6. 移除书签
            bookmark.remove()

            this.Editor.fire('change')
          })
        }
      }
    },
  }
}
</script>

<style lang="scss" scoped>
.tinymce-container {
  position: relative;
  line-height: normal;
}

.tinymce-container {
  :deep(.mce-fullscreen) {
    z-index: 10000;
  }
}

.tinymce-textarea {
  visibility: hidden;
  z-index: -1;
}

.editor-custom-btn-container {
  position: absolute;
  right: 4px;
  top: 4px;
  /*z-index: 2005;*/
}

.fullscreen .editor-custom-btn-container {
  z-index: 10000;
  position: fixed;
}

.editor-upload-btn {
  display: inline-block;
}
</style>

<style>
.editor-box {
  /* overflow: scroll; */
}

/* 在el-dialog中tinymce z-index 被太小而被遮挡时要加这两句 */
.tox-tinymce-aux {
  z-index: 99999 !important;
}

.tinymce.ui.FloatPanel {
  z-index: 99;
}

/* 导出Html（保存/确认采纳）按钮样式 */
button[aria-label="确认采纳"] {
  background-color: #409eff !important;
  color: #fff !important;
  border-radius: 4px;
  margin-left: 5px;
}

button[aria-label="确认采纳"]:hover {
  background-color: #66b1ff !important;
}

button[aria-label="确认采纳"] .tox-icon svg {
  fill: #fff !important;
}
</style>
