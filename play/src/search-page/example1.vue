<!--
 * @创建者: yujinjin9@126.com
 * @创建时间: 2025-01-13 11:55:27
 * @最后修改作者: yujinjin9@126.com
 * @最后修改时间: 2025-01-20 15:26:55
 * @项目的路径: \CMS-components\play\src\search-page\example1.vue
 * @描述: search-page组件的基础用法示例
-->
<template>
    <div class="example-page">
        <h3>基础用法</h3>
        <p class="demo-desc">search-page 组件将搜索表单和表格组合，适用于标准的搜索列表页面</p>
        <search-page :search-form-props="searchFormProps" :data-table-props="dataTableProps" />
        <demo-result :value="lastParameters" title="最近发送的查询参数" />
    </div>
</template>
<script setup lang="ts">
import { reactive, ref } from "vue";
import { SearchPage, type SearchFormProps, type DataTableProps } from "@yujinjin/cms-components-main/index";
import DemoResult from "../components/demo-result.vue";
import { queryDemoRows } from "../utils/demo";

const lastParameters = ref<Record<string, any> | null>(null);
const rows = Array.from({ length: 48 }, (_, index) => ({ id: index + 1, name: `演示项目 ${index + 1}`, status: index % 2 ? "0" : "1", createTime: "2026-11-02" }));

const searchFormProps = reactive<SearchFormProps>({
    fields: [
        { name: "keyword", label: "关键词", type: "input" },
        {
            name: "status",
            label: "状态",
            type: "select",
            data: [
                { label: "启用", value: "1" },
                { label: "禁用", value: "0" }
            ]
        }
    ]
});

const dataTableProps: DataTableProps = {
    columns: [
        { prop: "id", label: "ID", width: 80 },
        { prop: "name", label: "名称" },
        {
            prop: "status",
            label: "状态",
            type: "enum",
            data: [
                { value: "1", label: "启用" },
                { value: "0", label: "禁用" }
            ]
        },
        { prop: "createTime", label: "创建时间" }
    ],
    query: async (params: any) => {
        lastParameters.value = { ...params };
        await new Promise(resolve => setTimeout(resolve, 350));
        return queryDemoRows(rows, params);
    }
};
</script>
