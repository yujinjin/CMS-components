<template>
    <section class="demo-result" aria-live="polite">
        <div class="demo-result-heading">
            <h4>{{ title }}</h4>
            <slot name="actions" />
        </div>
        <pre>{{ formattedValue }}</pre>
    </section>
</template>
<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(defineProps<{ value: unknown; title?: string }>(), { title: "当前值" });
const formattedValue = computed(() => {
    if (props.value === undefined) return "暂无数据";
    return typeof props.value === "string" ? props.value || "空字符串" : JSON.stringify(props.value, null, 2);
});
</script>
