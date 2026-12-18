# SBARTEN GAMES

英文游戏工作室官网，目标域名：**https://sbartengames.com/**。

纯静态 HTML / CSS / JavaScript，无框架、无构建步骤、无运行依赖、无第三方字体、无统计和广告脚本。设计与 SVG 插画为本项目原创；参考网站只用于风格与信息结构参考。

## 本地预览

在项目目录运行：

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

打开 http://127.0.0.1:4173/ 。

## 页面与资源

- `index.html`：品牌首页、工作室介绍、创作方向、设计理念、滑块拼图。
- `styles.css`：桌面、平板、手机响应式样式，键盘焦点和减少动画偏好。
- `script.js`：移动导航与可解的 3×3 滑块拼图；进度只存在页面内存。
- `assets/`：品牌图标、原创 SVG 插画、社交分享卡片。
- `privacy-policy/`：仅适用于官网的隐私说明，不代替未来游戏的隐私政策。
- `terms-of-use/`：仅适用于官网的使用说明。
- `404.html`、`robots.txt`、`sitemap.xml`、`CNAME`、`.nojekyll`：静态托管与搜索引擎配置。

没有虚构游戏、商店链接、邮箱、用户量、评分、团队规模或发行状态。拿到真实资料后再补上游戏和联系模块。未来 App 的隐私政策需要根据该 App 实际使用的 SDK、广告、支付和数据处理另行制作。

## GitHub Pages 发布

1. 将网站文件提交到用户自己的 GitHub 仓库。
2. 在仓库 **Settings → Pages** 选择 **Deploy from a branch**，选择网站所在分支，目录选 **/(root)**。
3. 在 **Custom domain** 填入 `sbartengames.com` 并保存。仓库根目录的 `CNAME` 已包含这个域名。
4. 先在 GitHub 绑定域名，再在 GoDaddy 配置 DNS。
5. GoDaddy 的 `@` A 记录指向下表四个地址；`www` CNAME 指向实际 GitHub 用户名的 `<username>.github.io`（不带仓库名）。保留已有邮箱 MX、TXT 等其他业务记录。需要修改的现有网站记录先备份。

| 类型 | 名称 | 值 |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | 实际 GitHub 用户名.github.io |

6. DNS 检查通过且证书签发后，开启 **Enforce HTTPS**。
7. 验证根域、`www` 跳转、证书、首页及两个说明页。

GitHub Free 的 Pages 一般使用公开仓库；如果账号方案支持，也可从私有仓库发布。当前项目只含可公开的网站文件，不包含凭据。

官方依据（2026-12-18 查阅）：

- [GitHub Pages 创建与发布](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [自定义域名和 DNS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

配置文件已经准备好，不代表远程仓库、DNS、证书或线上发布已经完成。
