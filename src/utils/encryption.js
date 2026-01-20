import CryptoJS from 'crypto-js'

// Base64加密
export function base64(txt) {
  return CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(txt))
}
