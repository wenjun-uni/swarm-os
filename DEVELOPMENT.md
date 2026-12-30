# SWARM OS · 多智能体监控台 · 开发指南

[使用说明](README.md) · [English](README.en.md)

## 运行路径

```mermaid
flowchart TD
    A["data.js 模拟数据"] --> B["App.jsx 会话状态"] --> C["Dashboard.jsx 指标与事件"]
    B --> D["Network.jsx 拓扑布局"]
    E["任务表单"] --> B
    D --> F["节点详情"]
```

`src/App.jsx` 管理视图和新任务。`src/Dashboard.jsx` 将吞吐、活动及时间线拆为独立卡片。`src/Network.jsx` 在 `makeLayout` 中计算节点坐标。增加角色时同步检查代理标识与拓扑中的引用。

## 怎样验证改动

1. 使用 Node.js 22.12 以上版本执行 `npm ci` 和 `npm run build`，再用 `npm run preview -- --host 127.0.0.1` 打开产物。
2. 发起一条名为 Demo 的任务，对照任务列表与事件流。刷新页面，确认回到初始数据。
3. 在预览地址末尾加 `?capture=portrait`，等页面设置 `data-swarm-ready` 后检查节点标签和卡片边缘。

## 后续计划

- 建立同一组任务在横屏和竖屏下的截图对比测试。
- 为事件暂停和恢复补充键盘操作提示。
