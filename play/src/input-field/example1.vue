<!--
 * @创建者: yujinjin9@126.com
 * @创建时间: 2024-12-26 11:07:34
 * @最后修改作者: yujinjin9@126.com
 * @最后修改时间: 2025-01-16 20:43:00
 * @项目的路径: \CMS-components\play\src\input-field\example1.vue
 * @描述: input-field组件的基础用法示例
-->
<template>
    <div class="example-page">
        <h3>基础用法</h3>
        <p class="demo-desc">基础的文本输入组件，通过 v-model 双向绑定数据</p>
        <div class="demo-block">
            <input-field v-model="value" placeholder="请输入" />
        </div>
        <demo-result :value="value">
            <template #actions><el-button size="small" text @click="value = ''">恢复初始值</el-button></template>
        </demo-result>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { InputField } from "@yujinjin/cms-components-main/index";
import DemoResult from "../components/demo-result.vue";

const value = ref("");
</script>
<style lang="scss" scoped>
.example-page {
    :deep(.el-input) {
        width: 350px;
    }
}
</style>
