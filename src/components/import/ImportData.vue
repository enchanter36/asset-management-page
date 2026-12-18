<template>
   <el-dialog v-model="show" width="45%" :title="title+'导入'" destroy-on-close draggable append-to-body @close="emit('close');show=false;">
     <div class="import">
       <div class="fs import-row">
         1.下载{{title}}导入模板:
         <el-button @click="downloadTemplate" class="ml-20px" :icon="Download" type="primary" size="default" plain>下载模板</el-button>
       </div>
       <div class="import-desc">{{downloadDesc}}</div>
       <div class="fs import-row mt-15px">
         2.上传导入文件:
         <el-upload
             ref="uploadRef"
             :action="apiUrl"
             :headers="header"
             :limit="1"
             :multiple="false"
             :data="params"
             accept=".xlsx, .xls"
             :on-exceed="handleExceed"
             :on-success="handleSuccess"
             style="display: flex;align-items: center">
           <el-button class="ml-20px" :icon="Upload" type="primary" size="default" plain>上传文件</el-button>
         </el-upload>
       </div>
       <div class="import-desc">{{uploadDesc}}</div>
       <slot name="table"></slot>
       <div class="fs import-row mt-15px" v-if="attachment">
         3.上传{{title}}附件:
         <slot name="attachment"></slot>
       </div>

       <div class="fs import-row mt-15px">
         <span>{{attachment?4:3}}</span>.点击导入按钮，数据即可导入系统
       </div>
       <slot name="foot"></slot>
     </div>

   </el-dialog>
</template>

<script setup lang="ts">

import {Download, Upload} from "@element-plus/icons-vue";
import {Local} from "/@/utils/storage";
import {ElMessage, genFileId, UploadProps, UploadRawFile} from "element-plus";


const props=defineProps({
  downloadDesc:{
    type:String,
    default:"请按照导入模板的格式导入数据，模板的表头名称不可更改，列表头行不能删除"
  },
  uploadDesc:{
    type:String,
    default:""
  },
  title:{
    type:String
  },
  fetchDownloadUrl: {
    type: Function,
    required: true
  },
  api:{
    type:String,
    required: true
  },
  params:{
    type:Object,
    default:()=>{}
  },
  attachment:{
    type:Boolean,
    default:false
  }
})
const show=ref(false)
const uploadRef = ref();
const header = { 'Access-Token': `${Local.get('token')}` };
const apiUrl =
    import.meta.env.VITE_NODE_ENV === 'development'
        ? ('/api'+props.api)
        : import.meta.env.VITE_API_URL + props.api;
const emit=defineEmits(['uploadError','success','close'])
const openImport=()=>{
  show.value=true
}
const closeImport=()=>{
  show.value=false
  emit('close')
}
const handleExceed: UploadProps['onExceed'] = (files) => {
  uploadRef.value!.clearFiles();
  const file = files[0] as UploadRawFile;
  file.uid = genFileId();
  uploadRef.value!.handleStart(file);
  uploadRef.value?.submit();
};

const handleSuccess = (response: any, file: any, fileList: any) => {
  if (!response.success) {
    // query.value.fileName = '';
    // fileList.value = fileList
    ElMessage.error(response.message);
    fileList.value=[]
    uploadRef.value?.clearFiles();
    emit('success',false)
  } else {
    console.log(response)
    emit('success',response.data)
    ElMessage.success(response.message);
  }
};
const downloadTemplate = async () => {
  try {
    const res = await props.fetchDownloadUrl({});
    const blob = new Blob([res]);
    const downloadUrl = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = props.title+'导入模板.xlsx';
      link.click();
      setTimeout(() => {
        document.body.removeChild(link);
      }, 100);

  } catch (error) {
    console.error('下载失败:', error);
  }
};
defineExpose({
  openImport,closeImport
});
</script>

<style scoped lang="scss">
.import{
  &-row{
    font-weight: bold;
    font-size: 15px;
    color: #3C3C3C;
  }
  &-desc{
    color: #A7A7A7;
    font-size: 14px;
    margin-top: 10px;
  }
}
.fs{
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
:deep(.el-upload-list__item .el-progress) {
  display: none !important;
}
</style>