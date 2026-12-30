/*
 * @创建者: yujinjin9@126.com
 * @创建时间: 2024-12-30 11:11:12
 * @最后修改作者: yujinjin9@126.com
 * @最后修改时间: 2025-01-02 09:30:28
 * @项目的路径: \CMS-components\packages\components\data-table\__tests__\table-column-enum.test.ts
 * @描述: 枚举数据列测试用例
 */
import { describe, test, expect } from "vitest";
import { mount } from "@vue/test-utils";
import TableColumnEnum from "../src/table-column-enum.vue";

describe("表格枚举列组件", () => {
    const mockEnums = [
        { label: "Active", value: 1 },
        { label: "Inactive", value: 0 },
        { label: "Pending", value: 2 },
        { label: "Error", value: 3 }
    ];

    const createWrapper = (props = {}) => {
        return mount(TableColumnEnum, {
            props: {
                data: mockEnums,
                ...props
            }
        });
    };

    describe("基础渲染", () => {
        test("值为 null 时显示占位符", () => {
            const wrapper = createWrapper();
            expect(wrapper.text()).toBe("-");
        });

        test("值为空字符串时显示占位符", () => {
            const wrapper = createWrapper({ value: "" });
            expect(wrapper.text()).toBe("-");
        });

        test("枚举列表为空时显示占位符", () => {
            const wrapper = createWrapper({
                value: 1,
                data: []
            });
            expect(wrapper.text()).toBe("1");
        });

        test("未匹配到枚举项时展示原值", () => {
            const wrapper = createWrapper({
                value: 999
            });
            expect(wrapper.text()).toBe("999");
        });
    });

    describe("单值展示", () => {
        test("展示单个枚举值对应的文案", () => {
            const wrapper = createWrapper({
                value: 1
            });
            expect(wrapper.text()).toBe("Active");
        });

        test("正确匹配布尔类型的枚举值", () => {
            const boolEnums = [
                { label: "Yes", value: true },
                { label: "No", value: false }
            ];

            const wrapper = createWrapper({
                value: true,
                data: boolEnums
            });
            expect(wrapper.text()).toBe("Yes");
        });
    });

    describe("多值展示", () => {
        test("使用默认分隔符展示多个枚举值", () => {
            const wrapper = createWrapper({
                value: "1,2"
            });
            expect(wrapper.text()).toBe("Active,Pending");
        });

        test("使用自定义分隔符展示多个枚举值", () => {
            const wrapper = createWrapper({
                value: "1|2",
                separator: "|"
            });
            expect(wrapper.text()).toBe("Active|Pending");
        });
        test("正确处理多个枚举值中的无效项", () => {
            const wrapper = createWrapper({
                value: "1,999,2"
            });
            expect(wrapper.text()).toBe("Active,999,Pending");
        });

        test("正确处理分隔字符串中的空项", () => {
            const wrapper = createWrapper({
                value: "1,,2"
            });
            expect(wrapper.text()).toBe("Active,,Pending");
        });

        test("字符串值能够匹配数值类型的枚举项", () => {
            const wrapper = createWrapper({
                value: "1"
            });
            expect(wrapper.text()).toBe("Active");
        });
    });

    describe("字符串编码匹配", () => {
        test("数字前缀不会让枚举顺序改变匹配结果", () => {
            const data = [
                { value: 1, label: "已提交" },
                { value: "1A", label: "待复核" }
            ];
            expect(createWrapper({ value: "1A", data }).text()).toBe("待复核");
            expect(createWrapper({ value: "1A", data: [...data].reverse() }).text()).toBe("待复核");
        });

        test("未匹配的字母数字编码、小数、指数和十六进制串保留原文", () => {
            const value = "1A,1.5,1e0,0x1";
            expect(createWrapper({ value }).text()).toBe(value);
        });

        test("字符串精确匹配优先于数值兼容，保留前导零的区别", () => {
            const data = [
                { value: 1, label: "数字" },
                { value: "1", label: "字符串" },
                { value: "01", label: "编号" }
            ];
            expect(createWrapper({ value: "1,01", data }).text()).toBe("字符串,编号");
            expect(createWrapper({ value: 1, data: [...data].reverse() }).text()).toBe("数字");
        });

        test("没有对应字符串时仍兼容带符号、空格和前导零的十进制整数", () => {
            const data = [...mockEnums, { value: -2, label: "负数" }];
            expect(createWrapper({ value: " +01 , -2 ,0", data }).text()).toBe("Active,负数,Inactive");
        });

        test("超出安全整数范围的编码不会因精度丢失匹配到其他值", () => {
            const value = "9007199254740993";
            const data = [{ value: Number.MAX_SAFE_INTEGER + 1, label: "相邻编号" }];
            expect(createWrapper({ value, data }).text()).toBe(value);
        });

        test("自定义字段和分隔符下逐项匹配并保留空项", () => {
            const wrapper = createWrapper({
                value: "1A|1||1B",
                separator: "|",
                valueKey: "code",
                textKey: "name",
                data: [
                    { code: 1, name: "已提交" },
                    { code: "1A", name: "待复核" }
                ]
            });
            expect(wrapper.text()).toBe("待复核|已提交||1B");
        });
    });

    describe("自定义字段配置", () => {
        test("使用自定义枚举取值字段", () => {
            const customEnums = [
                { name: "Active", code: "A" },
                { name: "Inactive", code: "I" }
            ];
            const wrapper = createWrapper({
                value: "A",
                data: customEnums,
                valueKey: "code",
                textKey: "name"
            });
            expect(wrapper.text()).toBe("Active");
        });
    });

    describe("布尔值", () => {
        test("正确展示布尔假值对应的文案", () => {
            const boolEnums = [
                { label: "Yes", value: true },
                { label: "No", value: false }
            ];
            const wrapper = createWrapper({
                value: false,
                data: boolEnums
            });
            expect(wrapper.text()).toBe("No");
        });

        test("布尔值不进行字符串拆分", () => {
            const wrapper = createWrapper({
                value: true,
                data: [{ label: "Yes", value: true }]
            });
            // Boolean 类型不应走 split 逻辑，应直接匹配
            expect(wrapper.text()).toBe("Yes");
        });
    });
});
