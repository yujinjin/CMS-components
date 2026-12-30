<!--
 * @创建者: yujinjin9@126.com
 * @创建时间: 2024-12-30 10:09:59
 * @最后修改作者: yujinjin9@126.com
 * @最后修改时间: 2025-01-21 17:13:59
 * @项目的路径: \CMS-components\packages\components\data-table\src\table-column-enum.vue
 * @描述: 枚举数据列
-->
<template>
    <div class="cms-table-column-enum">{{ enumText }}</div>
</template>
<script setup lang="ts">
import { type PropType, computed } from "vue";

defineOptions({
    name: "TableColumnEnum"
});

const props = defineProps({
    value: {
        type: [String, Number, Boolean],
        default: null
    },
    data: {
        type: Array as PropType<Record<string, any>[]>,
        default: function () {
            return [];
        }
    },
    // 分隔符，value值用','隔开时
    separator: {
        type: String,
        default: ","
    },
    valueKey: {
        type: String,
        default: "value"
    },
    textKey: {
        type: String,
        default: "label"
    }
});

// 数字/布尔值严格匹配，确保 0 和 false 不被当作空值；未命中时展示原值。
// 字符串按 separator 拆分，优先匹配原始编码，未命中时仅将完整的十进制安全整数按数字匹配。
const enumText = computed(() => {
    if (typeof props.value === "number" || typeof props.value === "boolean") {
        const findItem = props.data.find(dateItem => dateItem[props.valueKey] === props.value);
        return findItem ? findItem[props.textKey] : String(props.value);
    }
    if (!props.value || typeof props.value !== "string") {
        return "-";
    }
    return props.value
        .split(props.separator)
        .map(item => {
            if (!item) {
                return "";
            }
            let match = props.data.find(entry => entry[props.valueKey] === item);
            if (!match && /^[+-]?\d+$/.test(item.trim())) {
                const numericValue = Number(item);
                if (Number.isSafeInteger(numericValue)) {
                    match = props.data.find(entry => entry[props.valueKey] === numericValue);
                }
            }
            return match ? match[props.textKey] : item;
        })
        .join(props.separator);
});
</script>
