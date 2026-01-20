import { ElMessage } from 'element-plus'
const showMessage = Symbol('showMessage')

export default class domMessage {
  success(options, single = true) {
    this[showMessage]('success', options, single)
  }
  warning(options, single = true) {
    this[showMessage]('warning', options, single)
  }
  info(options, single = true) {
    this[showMessage]('info', options, single)
  }
  error(options, single = true) {
    this[showMessage]('error', options, single)
  }
  [showMessage](type = 'info', options, single) {
    if (single) {
      // 判断当前页是否有el-message标签，如果没有则执行弹窗操作
      if (document.getElementsByClassName('el-message').length === 0) {
        ElMessage[type](options)
      }
    } else {
      ElMessage[type](options)
    }
  }
}