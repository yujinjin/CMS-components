<!--
 * @创建者: yujinjin9@126.com
 * @创建时间: 2025-01-13 11:13:11
 * @最后修改作者: yujinjin9@126.com
 * @最后修改时间: 2025-01-16 15:00:37
 * @项目的路径: \CMS-components\play\src\web-editor\example3.vue
 * @描述: web-editor组件的图片上传示例
-->
<template>
    <div class="example-page">
        <h3>图片上传</h3>
        <p class="demo-desc">通过 onImgUpload 处理图片选择。此示例仅在浏览器读取图片，图片会插入当前光标位置，不上传到服务器。</p>
        <div class="demo-block">
            <web-editor v-model="content" :on-img-upload="handleUploadImage" />
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { ElMessage } from "element-plus";
import { WebEditor } from "@yujinjin/cms-components-main/index";

const content = ref("<p>这是一个支持图片上传的富文本编辑器示例</p>");

// 模拟图片上传逻辑
const handleUploadImage = async (file: File) => {
    return new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = e => {
            resolve(e.target!.result as string);
            ElMessage.success("图片上传成功");
        };
        reader.onerror = e => {
            reject(e);
            ElMessage.error("图片上传失败");
        };
        reader.readAsDataURL(file);
    });
};
</script>
