# Wenqi Guo 的学术主页

本站使用 Hugo 和 HugoBlox 构建。页面正文使用英文，导航顺序由 `config/_default/menus.yaml` 控制。

| 页面 | 地址 | 编辑位置 |
| --- | --- | --- |
| Home | `/` | `content/_index.md` 配置首页布局，个人资料来自 `data/authors/me.yaml` |
| Research | `/research/` | 在 `content/research.md` 的第二条 `---` 下方用 Markdown 编写研究方向和论文列表 |
| CV | `/cv/` | `content/cv.md` 中的 `education: me` 引用教育时间线，可在第二条 `---` 下方补充其他经历 |

## 更新个人资料

在 `data/authors/me.yaml` 修改姓名、身份、学校和简介。替换 `assets/media/authors/me.png` 可更新头像。

首页和 CV 共用 `education` 列表，按文件顺序从上到下显示。把当前经历放在第一条，保留 `current: true`。有确切日期时，给当前经历添加 `start`，给已完成的经历添加 `start` 和 `end`。日期使用带引号的年份或年月。未填写日期时，页面显示 Present 或 Completed。

时间线的结构在 `layouts/_partials/education-timeline.html`，样式在 `assets/css/custom.css`。

## 本地预览

使用 Hugo Extended 0.162.1、Go、Node.js 22 和 pnpm 10.14.0。在仓库根目录运行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开 [本地站点](http://localhost:1313/)。首次运行需要下载 Hugo 模块。

## 构建和部署

运行 `pnpm build` 生成 `public/` 并建立 Pagefind 搜索索引。推送到 `main` 后，GitHub Actions 会构建站点并部署到 GitHub Pages。发布地址由工作流读取，生成文件无需提交。
