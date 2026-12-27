# 三页式学术主页模板

使用 Hugo 和 HugoBlox 搭建个人学术主页。模板包含 Home、Research 和 CV 三个英文页面。首页与简历共用一份教育经历，修改一次即可同步更新。

## 快速开始

1. 将模板复制到自己的仓库，克隆到本地并进入项目根目录。
2. 安装 Hugo Extended 0.162.1、Go、Node.js 22 和 pnpm 10.14.0。
3. 运行以下命令，首次启动时需要联网下载依赖和 Hugo 模块。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开 [本地预览](http://localhost:1313/)。修改 Markdown 或 YAML 文件并保存后，浏览器会自动刷新。

## 替换个人资料

在 [data/authors/me.yaml](data/authors/me.yaml) 中填写自己的资料。保留 `slug: me` 和文件名，首页及 CV 通过 `me` 读取这份数据。

```yaml
schema: hugoblox/author/v1
slug: me
is_owner: true
name:
  display: "Your Name"
  given: "Your Given Name"
  family: "Your Family Name"
role: "Your Position"
affiliations:
  - name: "Your Institution"
    url: "https://example.org/"
bio: |
  Write a short introduction here.
  Describe your research interests and current work.

education:
  - degree: "Current Degree"
    institution: "Current Institution"
    start: "2023"
    current: true
  - degree: "Previous Degree"
    institution: "Previous Institution"
    start: "2018"
    end: "2022"
```

- `bio` 是 biography 的缩写，对应首页 About 下的简介正文。`|` 表示下方是多行文本，每行需缩进两个空格。
- `education` 按填写顺序显示。在读经历使用 `current: true`，结束时间会显示为 Present。已完成的经历填写 `start` 和 `end`，年份用引号包裹。
- 用自己的方形头像替换 `assets/media/authors/me.png`，保持路径和文件名不变。

## 编辑页面

| 页面 | 文件 | 修改方法 |
| --- | --- | --- |
| Home | [content/_index.md](content/_index.md) | 配置首页布局和背景。如需更改 About 标题，在 `username: me` 下方同级添加 `about_title: "自定义标题"`。 |
| Research | [content/research.md](content/research.md) | 将第二条 `---` 下方的占位文字替换为研究方向、论文列表和链接。 |
| CV | [content/cv.md](content/cv.md) | 保留 `education: me` 显示教育时间线，在第二条 `---` 下方用 Markdown 添加工作经历、奖项等内容。 |

在 [config/_default/menus.yaml](config/_default/menus.yaml) 修改导航名称和链接。`weight` 越小，菜单项越靠左。时间线样式位于 [assets/css/custom.css](assets/css/custom.css)。

## 构建与发布

发布前请检查以下内容，确保站点和仓库使用自己的信息。

- 在 `config/_default/params.yaml` 中修改 `hugoblox.identity.name` 和 `description`，并检查页脚的版权设置。
- 在 `config/_default/hugo.yaml` 中将 `baseURL` 改为自己的站点地址，保留末尾的 `/`。项目站点的地址还需包含仓库名。
- 在 `package.json` 中更新项目名称和描述，确认头像、个人资料及三个页面均已替换。

运行 `pnpm build` 生成静态站点和 Pagefind 搜索索引。输出目录为 `public/`，无需提交。

使用 GitHub Pages 时，在仓库的 **Settings → Pages** 中将发布来源选为 **GitHub Actions**。推送到 `main` 分支后，现有工作流会使用 GitHub Pages 提供的地址构建并部署站点。
