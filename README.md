# present2U 💌

一个送给她的静态网页礼物。  
没有后端、没有数据库，纯 HTML/CSS/JS，放到 Git 仓库就能被看到。

## 在线预览

- GitHub Pages：https://mainredstoner.github.io/present2U/
- 主仓库：https://cnb.cool/MainR256/present2U
- 镜像：https://github.com/MainRedstoner/present2U

## 本地预览

直接用浏览器打开 `index.html` 即可，或者起一个简单静态服务器：

```bash
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 已配置

- Git 仓库：`main` 分支，已设置两个 remote：
  - `origin` → cnb.cool
  - `github` → GitHub
- GitHub Pages 使用 `gh-pages` 分支发布，推送 `main` 后由 Actions 自动同步。
- 纯静态页面，也可托管到 cnb.cool / 其他静态站点。

## 服务器上的 present2U

在 devbox 的终端里输入：

```bash
present2U
# 也可以指定目录：present2U /path/to/dir
```

它会打开一个会根据当前目录生成的小礼物：

- 自动展示当前目录内容（目录/文件/符号链接/隐藏项统计）
- 根据终端宽高自动调整标题字体、列表列数、是否显示鲸鱼彩蛋
- 带粉蓝呼吸标题、目录信息逐字显示、列表逐行出现、鲸鱼呼吸、逐字留言、爱心星光等全套终端动效
- 支持 `--no-anim` 关闭动画、`--no-clear` 不清屏

## 后续想加什么

可以在 `index.html`、`style.css`、`script.js` 里改：

- 把占位文字换成你们之间的话
- 加照片 / 小视频 / 背景音乐
- 加日期倒数、纪念日
- 加随机信件 / 小游戏 / 藏头诗
- 加一个“每天都变”的今日留言
