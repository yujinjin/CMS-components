<template>
    <div class="example-page overview-page">
        <div class="overview-content">
            <header class="overview-header">
                <span class="overview-eyebrow">CMS COMPONENTS / PLAY</span>
                <h1>组件演示工作台</h1>
                <p>从基础输入到完整查询页面，在真实交互中了解组件的用法与状态。</p>
                <div class="overview-summary">
                    {{ sections.length }} 个组件
                    <span>·</span>
                    {{ exampleCount }} 个演示场景
                    <span>·</span>
                    Vue 3 + Element Plus
                </div>
            </header>
            <nav class="quick-links" aria-label="常用演示">
                <router-link to="/search-page/example1">
                    完整查询页面
                    <span>→</span>
                </router-link>
                <router-link to="/input-form/example3">
                    表单验证
                    <span>→</span>
                </router-link>
                <router-link to="/img-upload/example3">
                    图片裁剪
                    <span>→</span>
                </router-link>
            </nav>
            <div class="component-grid">
                <section v-for="section in sections" :key="section.name" class="component-card">
                    <div class="component-card-heading">
                        <el-icon :size="22"><component :is="section.icon" /></el-icon>
                        <span>{{ section.children.length }} 个场景</span>
                    </div>
                    <h2>{{ labels[section.name] || section.title }}</h2>
                    <code>{{ section.name }}</code>
                    <div class="component-examples">
                        <router-link v-for="example in section.children.slice(0, 3)" :key="example.path" :to="example.path">{{ example.title }}</router-link>
                    </div>
                    <router-link class="component-enter" :to="section.children[0].path">
                        查看演示
                        <span>→</span>
                    </router-link>
                </section>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { type Component, computed } from "vue";

const props = defineProps<{
    sections: { name: string; title: string; icon?: Component; children: { title: string; path: string }[] }[];
}>();
const exampleCount = computed(() => props.sections.reduce((count, section) => count + section.children.length, 0));
const labels: Record<string, string> = {
    "svg-icon": "矢量图标",
    "check-select": "复选下拉框",
    "img-upload": "图片上传",
    "web-editor": "富文本编辑器",
    "input-field": "输入字段",
    "search-field": "查询字段",
    "input-form": "输入表单",
    "search-form": "查询表单",
    "data-table": "数据表格",
    "action-bar": "操作栏",
    "dialog-form": "弹窗表单",
    "search-page": "查询页面"
};
</script>
