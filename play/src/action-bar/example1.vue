<!--
 * @创建者: yujinjin9@126.com
 * @创建时间: 2025-01-13 10:58:22
 * @最后修改作者: yujinjin9@126.com
 * @最后修改时间: 2025-01-13 16:00:36
 * @项目的路径: \CMS-components\play\src\action-bar\example1.vue
 * @描述: action-bar组件基础用法示例
-->
<template>
    <div class="example-page">
        <h3>基础用法</h3>
        <p class="demo-desc">action-bar 组件用于展示操作按钮组，通过 buttons 属性配置按钮列表</p>
        <div class="demo-block">
            <action-bar :buttons="buttons" :select-rows="selectedRows">
                <el-button :icon="Download" @click="exportRows">查看导出数据</el-button>
            </action-bar>
            <el-table :data="rows" @selection-change="value => (selectedRows = value)">
                <el-table-column type="selection" width="48" />
                <el-table-column prop="id" label="编号" width="90" />
                <el-table-column prop="name" label="名称" />
            </el-table>
        </div>
        <demo-result :value="feedback" title="操作反馈">
            <template #actions><el-button size="small" text @click="reset">恢复数据</el-button></template>
        </demo-result>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Download } from "@element-plus/icons-vue";
import { type ActionButton, ActionBar } from "@yujinjin/cms-components-main/index";
import DemoResult from "../components/demo-result.vue";

const initialRows = [
    { id: 1, name: "演示项目一" },
    { id: 2, name: "演示项目二" }
];
const rows = ref(initialRows.map(row => ({ ...row })));
const selectedRows = ref<typeof initialRows>([]);
const feedback = ref("勾选表格行后可批量删除，也可新增项目。");
let nextId = 3;
const reset = () => {
    rows.value = initialRows.map(row => ({ ...row }));
    selectedRows.value = [];
    nextId = 3;
    feedback.value = "已恢复初始数据。";
};
const exportRows = () => {
    feedback.value = JSON.stringify(selectedRows.value.length ? selectedRows.value : rows.value, null, 2);
};
const buttons = ref<ActionButton[]>([
    {
        contents: "新增",
        type: "primary",
        click: () => {
            rows.value.push({ id: nextId, name: `新增项目 ${nextId++}` });
            feedback.value = "已添加一条本地数据。";
        }
    },
    {
        contents: "批量删除",
        click: async selected => {
            if (!selected.length) {
                feedback.value = "请先选择需要删除的行。";
                return;
            }
            await new Promise(resolve => setTimeout(resolve, 500));
            const ids = new Set(selected.map(row => row.id));
            rows.value = rows.value.filter(row => !ids.has(row.id));
            feedback.value = `已删除 ${ids.size} 条本地数据。`;
        }
    }
]);
</script>
