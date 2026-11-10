import { onUnmounted } from "vue";

/** 只在浏览器内读取文件，不上传到服务器；回显实际选择或裁剪后的图片。 */
export const readDemoImage = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("图片读取失败，请重新选择"));
        reader.readAsDataURL(file);
    });

/** Blob URL 不包含逗号，适用于逗号分隔的字符串模型；卸载时释放本页创建的资源。 */
export const useDemoImageUpload = () => {
    const urls = new Set<string>();
    onUnmounted(() => urls.forEach(url => URL.revokeObjectURL(url)));
    return async (file: File) => {
        const url = URL.createObjectURL(file);
        urls.add(url);
        return url;
    };
};

/** 本地查询先过滤再分页，保证演示中的总数、页码和可见结果一致。 */
export const queryDemoRows = <T extends { name: string; status?: string }>(rows: T[], parameters: Record<string, any> = {}) => {
    const keyword = String(parameters.keyword ?? "").trim();
    const status = parameters.status;
    const filtered = rows.filter(row => (!keyword || row.name.includes(keyword)) && (status === "" || status === null || status === undefined || row.status === String(status)));
    const pageNo = Number(parameters.pageNo) || 1;
    const pageSize = Number(parameters.pageSize) || 20;
    return { rows: filtered.slice((pageNo - 1) * pageSize, pageNo * pageSize), total: filtered.length };
};
