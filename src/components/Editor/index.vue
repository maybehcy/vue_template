
<!--
 * @ description:富文本
 * @ author: lonely
 * @ created_at: 2022-09-22 13:46:03
 * @ modified_record:
 * @ modified_by: lonely
 * @ modified_time: 2022-11-21 16:07:01
 -->
<template>
    <div class='editor-container'>
        <toolbar :editor=" editorRef " :defaultConfig=" toolbarConfig " :mode=" mode " style="border-bottom: 1px solid #ccc;" />
        <Editor class="editor" :model-value=" contentValue " @update:model-value=" onChange " :defaultConfig=" editorConfig "
            :mode=" mode " @onCreated=" handleCreated " />
    </div>
</template>

<script setup>
import {
    Editor, Toolbar
} from "@wangeditor/editor-for-vue"
import {
    computed,
    nextTick,
    ref,
    shallowRef, watch
} from "vue"
// import {
//     getToken
// } from "@views/User/Login/api"
import {
    ElMessage
} from "element-plus"
import xss from "xss"

const baseUrl = import.meta.env.VITE_API_URL

const _ = defineProps( {
    modelValue: {
        type: String,
        default: ""
    },
    placeholder: {
        type: String,
        default: ""
    },
    disabled: {
        type: Boolean,
        default: false
    },
    excludeKeys: {
      type: Array,
      default: () => ["insertImage", "group-video", "fullScreen", "emotion", "todo", "undo", "redo"]
    }
} )

const emit = defineEmits( [ "update:modelValue" ] )


const baseUrlIMG = import.meta.env.VITE_BASE_IMAGE_PATH
const contentValue = ref( "" )
const myxss = new xss.FilterXSS( {
    onIgnoreTagAttr: function ( tag, name, value, isWhiteAttr ) {
        if ( name === "style" ) {
            return name + "=\"" + xss.escapeAttrValue( value ) + "\""
        }
    }
} )

const editorRef = shallowRef()
const mode = "default"
const toolbarConfig = {
    excludeKeys: _.excludeKeys
}
const editorConfig = {
    placeholder: _.placeholder,
    disabled: _.disabled,
    MENU_CONF: {
        uploadImage: {
            server: `${baseUrl}/tbProject/uploadHead`,
            timeout: 5 * 1000,
            fieldName: "file",
            maxFileSize: 10 * 1024 * 1024,
            headers: {
                // token: getToken(),
                Authorization: window.btoa( "bearerDispense" )
            },
            // meta: {
            //     fileClassify: "editor"
            // },
            onError( file, err, res ) {
                console.log(
                    "图片上传失败：file:", file, ",err:", err, ",res:", res
                )
                if ( file.size > 10 * 1024 * 1024 ) {
                    ElMessage.error( {
                        message: "图片大小不能超过3M"
                    } )
                } else {
                    ElMessage.error( {
                        message: file.name + "图片上传失败"
                    } )
                }
            },
            customInsert( res, insertFn ) {
                insertFn( baseUrlIMG + "/tbMeeting/preview?fileName=" + res.data, "", "" )
            }
        },
        uploadVideo: {
          server: `${baseUrl}/table-account/uploadHead`,
          timeout: 5 * 1000,
          fieldName: "file",
          maxFileSize: 200 * 1024 * 1024,
          headers: {
            // token: getToken(),
            Authorization: window.btoa( "bearerDispense" )
          },
          meta: {
            fileClassify: "editor"
          },
          onError( file, err, res ) {
            ElMessage.error( {
              message: file.name + "视频上传失败"
            } )
          },
          customInsert( res, insertFn ) {
            insertFn( baseUrlIMG + res.data, "", "" )
          }
        }
    }
}

watch( () => _.disabled, ( n ) => {
    if ( n ) {
        nextTick(()=>{
            editorRef.value.disable()
        })
    }
} )

watch( () => _.modelValue, ( n ) => {
  contentValue.value = n
  /*if ( editorRef.value.isEmpty() ) {
    contentValue.value = myxss.process( n )
  }*/
}, {
    immediate: true
} )

const handleCreated = ( editor ) => {
    editorRef.value = editor
    if ( _.disabled ) {
        editor.disable()
    }
}

function onChange( value ) {
    contentValue.value = value
  console.log("editorRef", editorRef.value)
  console.log("getHtml", editorRef.value.getHtml())
  console.log("isEmpty", editorRef.value.isEmpty())
  if (editorRef.value.getText().trim().length > 0 || editorRef.value.getHtml().indexOf("img") !== -1 || editorRef.value.getHtml().indexOf("video") !== -1 ) {
    emit( "update:modelValue", value )
  } else {
    emit( "update:modelValue", "" )
  }

    // emit( "update:modelValue", myxss.process( value ) )
}
</script>

<style lang='scss' scoped>
.editor-container {
    z-index: 11;
    border: 1px solid #ccc;
}

.editor {
    height: 500px !important;
    overflow-y: hidden;
}

:deep(.w-e-text-container) {
    min-height: 320px;
}
</style>
