<!--
 * @创建者: yujinjin9@126.com
 * @创建时间: 2024-11-05 10:10:53
 * @最后修改作者: yujinjin-jk
 * @最后修改时间: 2026-06-11
 * @项目的路径: \CMS-components\play\src\check-select\example1.vue
 * @描述: check-select组件基础用法示例
-->
<template>
    <div class="example-page">
        <h3>基础用法</h3>
        <p class="demo-desc">基础的多选下拉组件，通过 v-model 绑定选中值数组</p>
        <div class="demo-block">
            <check-select v-model="values" :data="data" option-value-key="id" option-label-key="name" />
        </div>
        <demo-result :value="values">
            <template #actions><el-button size="small" text @click="values = ['1', '2']">恢复初始值</el-button></template>
        </demo-result>
    </div>
</template>
<script setup lang="ts">
import { CheckSelect } from "@yujinjin/cms-components-main/index";
import { ref } from "vue";
import DemoResult from "../components/demo-result.vue";

const values = ref(["1", "2"]);
const data: Array<{ id: string; name: string }> = Array.from({ length: 10 }, (value, index) => ({ id: index.toString(), name: `选项 ${index}` }));
</script>
