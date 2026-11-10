<!--
 * @创建者: yujinjin9@126.com
 * @创建时间: 2025-01-13 10:48:19
 * @最后修改作者: yujinjin9@126.com
 * @最后修改时间: 2025-01-13 16:44:57
 * @项目的路径: \CMS-components\play\src\data-table\example1.vue
 * @描述: data-table组件基础用法示例
-->
<template>
    <div class="example-page">
        <h3>基础用法</h3>
        <p class="demo-desc">data-table 组件封装了分页表格的常用功能，通过 columns 配置列</p>
        <div class="button-panel"><el-button @click="restoreRows">恢复数据</el-button></div>
        <data-table ref="tableRef" :columns="columns" :query="queryList" @update:select-rows="value => (selectedRows = value)">
            <template #dataTable_name="{ row }">
                <el-tag>{{ row.name }}</el-tag>
            </template>
        </data-table>
        <demo-result :value="{ selectedRows, feedback }" title="表格操作结果" />
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { DataTable, type DataTableRef, type DataTableColumn } from "@yujinjin/cms-components-main/index";

import DemoResult from "../components/demo-result.vue";

const tableRef = ref<DataTableRef>();
const selectedRows = ref<Record<string, any>[]>([]);
const feedback = ref("可选择数据，或点击编辑、删除观察对应操作。");
const initialRows = [
    { id: 1, name: "张三", age: 18, address: "北京市" },
    { id: 2, name: "李四", age: 20, address: "上海市" }
];
const rows = ref(initialRows.map(row => ({ ...row })));
const restoreRows = () => {
    rows.value = initialRows.map(row => ({ ...row }));
    feedback.value = "已恢复初始数据。";
    tableRef.value?.queryDataList();
};

const columns = ref<DataTableColumn<any>[]>([
    { type: "selection" },
    { prop: "id", label: "ID", width: 80 },
    { prop: "name", label: "名称", slot: "dataTable_name" },
    { prop: "age", label: "年龄" },
    { prop: "address", label: "地址" },
    {
        type: "action",
        width: 150,
        buttons: [
            {
                contents: "编辑",
                handleCode: "EDIT",
                click: row => {
                    feedback.value = `正在编辑 ${row.name}，当前数据：${JSON.stringify(row)}`;
                }
            },
            {
                contents: "删除",
                handleCode: "DELETE",
                click: async row => {
                    rows.value = rows.value.filter(item => item.id !== row.id);
                    await tableRef.value?.queryDataList(false);
                    feedback.value = `已删除 ${row.name}。`;
                }
            }
        ]
    }
]);

const queryList = async () => {
    return new Promise(resolve =>
        setTimeout(
            () =>
                resolve({
                    rows: rows.value,
                    total: rows.value.length
                }),
            500
        )
    );
};
</script>
