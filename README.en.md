# SWARM OS · Agent dashboard

![Swarm OS](showcase/cover.svg)

[简体中文](README.md) · [Architecture & roadmap · 中文](DEVELOPMENT.md) · [Checks](https://github.com/wenjun-uni/swarm-os/actions/workflows/checks.yml) · **[Try it online](https://wenjun-uni-projects.wenjunzeng.chatgpt.site/demo/swarm-os/)** · [Releases](https://github.com/wenjun-uni/swarm-os/releases)

Follow a simulated mission across a network of agents. Explore the topology, inspect individual roles and compare throughput over different time windows. All events and metrics come from the front end.

![Swarm OS · Sample session](showcase/preview.png)

## Launch

Install Node.js 22.12 or later and npm. Run these commands from the project root.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open the [dashboard](http://127.0.0.1:5173/) or the URL printed by Vite.

- Select **Deploy mission**, enter a name, choose an agent and click **Launch mission**.
- Find the mission in **Workflows**. Inspect its owner under **Agents** and look for the event in **Telemetry**.
- Switch the **Throughput** range. Open **Capture** to check the portrait layout, then press Esc to exit.

## Preview a build

Run `npm run build` followed by `npm run preview -- --host 127.0.0.1`. For screenshot automation, wait for `data-swarm-ready="true"` or listen for `swarm:ready`.

Reloading restores the sample data from `src/data.js`. Use fictional tasks. The dashboard has no model connection or live cluster integration.

## Related projects

[AXIOM](https://github.com/wenjun-uni/axiom-local) · [Learn by Building](https://github.com/wenjun-uni/learn-by-building) · [All projects](https://github.com/wenjun-uni/wenjun-uni)

## License

[MIT](LICENSE) applies to the original code contributed here. Upstream code, third-party data, assets and trademarks retain their own terms.
