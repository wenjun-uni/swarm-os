# SWARM OS · 多智能体监控台

![Swarm OS](showcase/cover.svg)

[English](README.en.md) · [架构、开发与路线图](DEVELOPMENT.md) · [自动测试](https://github.com/wenjun-uni/swarm-os/actions/workflows/checks.yml) · **[在线演示](https://wenjun-uni-projects.wenjunzeng.chatgpt.site/demo/swarm-os/)** · [发布版本](https://github.com/wenjun-uni/swarm-os/releases)

在一张面板上查看模拟智能体的协作关系、任务进度、吞吐量和活动日志。可以发起一条演示任务，再沿着拓扑图追踪每个节点的职责与负载。界面采用 React、Tailwind CSS 和 Lucide，字体从项目依赖中加载。

![Swarm OS · 示例画面](showcase/preview.png)

## 本地运行

安装 Node.js 22.12 或更高版本，在项目根目录执行以下命令。

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

打开 [本地监控台](http://127.0.0.1:5173/)。如端口已占用，使用终端显示的地址。

## 试一条任务

1. 选择 **Deploy mission**，填入任务名并指定一个负责的智能体，随后点击 **Launch mission**。
2. 在 **Workflows** 中检查任务状态，从 **Agents** 打开节点详情，查看角色和当前负载。
3. 在 **Throughput** 卡片中切换时间范围，观察数据变化。打开 **Telemetry** 查看事件日志。
4. 选择 **Capture** 查看竖屏布局，按 Esc 返回。也可直接打开 [竖屏模式](http://127.0.0.1:5173/?capture=portrait)。

## 构建与验证

```sh
npm run build
npm run preview -- --host 127.0.0.1
```

构建结果位于 `dist/`。打开预览地址，创建一条任务，确认面板显示新任务名。页面加载完毕后，根元素会带有 `data-swarm-ready="true"` 标记，并发出 `swarm:ready` 事件，便于编写截图测试。

## 使用范围

节点、任务和指标是前端模拟数据，定义在 `src/data.js`。新建的任务只在当前页面会话中保留，刷新会恢复初始状态。页面不连接模型服务或真实计算集群。

## 相关项目

[AXIOM](https://github.com/wenjun-uni/axiom-local) · [Learn by Building](https://github.com/wenjun-uni/learn-by-building) · [作品目录](https://github.com/wenjun-uni/wenjun-uni)

## 许可范围

本项目的原创代码采用 [MIT 许可](LICENSE)。上游代码、第三方数据、素材和商标分别遵循原有条款。
