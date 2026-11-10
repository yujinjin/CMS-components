<!--
 * @创建者: yujinjin9@126.com
 * @创建时间: 2025-01-13 11:46:07
 * @最后修改作者: yujinjin9@126.com
 * @最后修改时间: 2025-01-15 17:18:18
 * @项目的路径: \CMS-components\play\src\dialog-form\example1.vue
 * @描述: dialog-form组件的基础用法示例
-->
<template>
    <div class="example-page">
        <h3>基础用法</h3>
        <p class="demo-desc">dialog-form 组件将弹窗和表单组合使用，适用于新增、编辑等弹窗表单场景。</p>

        <div class="button-panel">
            <el-button type="primary" @click="handleAdd">新增</el-button>
        </div>

        <dialog-form ref="dialogFormRef" :is-show="visible" :input-form-props="{ fields }" :dialog-props="{ title: '新增用户' }" :buttons="buttons" @close="visible = false" />
        <demo-result :value="submittedValue" title="最近提交的表单" />
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { ElMessage } from "element-plus";
import { DialogForm, type DialogFormButton, type InputFormField, type DialogFormRef } from "@yujinjin/cms-components-main/index";
import DemoResult from "../components/demo-result.vue";

const visible = ref(false);
const submittedValue = ref<Record<string, any> | null>(null);

const dialogFormRef = ref<DialogFormRef>();

const fields: InputFormField[] = [
    { name: "name", label: "姓名", type: "input", rules: [{ required: true, message: "请输入姓名" }] },
    { name: "age", label: "年龄", type: "inputNumber" },
    { name: "email", label: "邮箱", type: "input" }
];

const handleAdd = () => {
    visible.value = true;
};

const handleSubmit = async (data: any) => {
    await dialogFormRef.value?.validate();
    submittedValue.value = { ...data };
    ElMessage.info(`提交数据: ${JSON.stringify(data)}`);
};

const handleCancel = () => {
    ElMessage.info("取消");
};

const buttons = ref<DialogFormButton[]>([
    { type: "primary", contents: "提交", click: handleSubmit },
    { type: "danger", contents: "取消", click: handleCancel }
]);
</script>
