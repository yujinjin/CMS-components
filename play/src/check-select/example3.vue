<!--
 * @创建者: yujinjin9@126.com
 * @创建时间: 2025-01-13 10:02:18
 * @最后修改作者: yujinjin-jk
 * @最后修改时间: 2026-06-11
 * @项目的路径: \CMS-components\play\src\check-select\example3.vue
 * @描述: check-select组件可清空可最多限制示例
-->
<template>
    <div class="example-page">
        <h3>可清空可最多限制</h3>
        <p class="demo-desc">通过 props.multipleLimit 限制最大选择数量，props.clearable 支持一键清空</p>
        <div class="demo-block">
            <check-select v-model="values" :data="data" option-value-key="id" option-label-key="name" :props="{ multipleLimit: 3, clearable: true }" />
        </div>
        <p class="demo-desc">输入关键词后，全选只作用于匹配选项。达到 3 项上限时，全选入口禁用；取消单项可释放名额。</p>
        <demo-result :value="{ selected: values, count: values.length, limit: 3 }" title="选择结果">
            <template #actions><el-button size="small" text @click="values = []">清空选择</el-button></template>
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
