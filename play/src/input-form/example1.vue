<!--
 * @创建者: yujinjin9@126.com
 * @创建时间: 2025-01-13 11:28:15
 * @最后修改作者: yujinjin9@126.com
 * @最后修改时间: 2025-01-17 09:53:41
 * @项目的路径: \CMS-components\play\src\input-form\example1.vue
 * @描述: input-form组件的基础用法示例
-->
<template>
    <div class="example-page">
        <h3>基础用法</h3>
        <p class="demo-desc">input-form 组件用于表单输入场景，通过 fields 配置表单项</p>
        <input-form ref="formRef" :value="formData" :fields="fields" @field-value-change="(_, __, ___, value) => (currentValue = { ...value })" />
        <div class="button-panel">
            <el-button type="primary" @click="submit">校验并提交</el-button>
            <el-button @click="reset">恢复初始值</el-button>
            <span role="status">{{ feedback }}</span>
        </div>
        <demo-result :value="currentValue" title="当前表单值" />
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { type InputFormField, type InputFormRef, InputForm } from "@yujinjin/cms-components-main/index";
import DemoResult from "../components/demo-result.vue";

const formData = ref({
    name: "",
    age: null,
    email: ""
});
const formRef = ref<InputFormRef>();
const currentValue = ref<Record<string, any>>({ ...formData.value });
const feedback = ref("填写姓名后可提交，留空时可查看校验反馈。");
const submit = async () => {
    try {
        await formRef.value?.validate();
        currentValue.value = formRef.value?.getInputValue() || {};
        feedback.value = "校验通过，表单已在本地提交。";
    } catch {
        feedback.value = "校验未通过，请检查必填项。";
    }
};
const reset = () => {
    formData.value = { name: "", age: null, email: "" };
    currentValue.value = { ...formData.value };
    formRef.value?.getFormRef()?.clearValidate();
    feedback.value = "已恢复初始值。";
};

const fields: InputFormField[] = [
    { name: "name", label: "姓名", type: "input", rules: [{ required: true, message: "请输入姓名" }] },
    { name: "age", label: "年龄", type: "inputNumber" },
    { name: "email", label: "邮箱", type: "input" }
];
</script>
