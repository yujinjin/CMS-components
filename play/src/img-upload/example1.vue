<!--
 * @创建者: yujinjin9@126.com
 * @创建时间: 2024-11-19 16:10:06
 * @最后修改作者: yujinjin9@126.com
 * @最后修改时间: 2025-01-13 10:30:26
 * @项目的路径: \CMS-components\play\src\img-upload\example1.vue
 * @描述: img-upload组件的基础用法示例
-->
<template>
    <div class="example-page">
        <h3>基础用法</h3>
        <p class="demo-desc">最简单的图片上传组件用法，通过 v-model 绑定图片 URL 数组</p>
        <div class="demo-block">
            <img-upload v-model="values" :upload-request="uploadRequest" />
        </div>
        <p class="demo-desc">文件仅在当前浏览器内读取，不发送到服务器。选择不同图片即可看到对应预览。</p>
        <demo-result :value="{ count: values.length, images: values.map((url, index) => ({ index: index + 1, source: url.startsWith('data:') ? '本地图片' : url })) }" title="图片列表">
            <template #actions><el-button size="small" text @click="values = []">清空图片</el-button></template>
        </demo-result>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { ImgUpload } from "@yujinjin/cms-components-main/index";
import { readDemoImage } from "../utils/demo";
import DemoResult from "../components/demo-result.vue";
import img from "./03.jpeg";

const values = ref<string[]>([]);

const uploadRequest = readDemoImage;
</script>
