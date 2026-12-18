# Vibe Coding 作品集

[浏览作品集](https://decadeheart.github.io/vibe/) · [宠物时光机介绍](https://decadeheart.github.io/pet/) · [家庭 KTV 演示](https://decadeheart.github.io/vibe/ktv/) · [食标通样例](https://decadeheart.github.io/vibe/ocr/) · [AI4Network 主站介绍](https://decadeheart.github.io/vibe/hub/)

![宠物时光机、家庭 KTV、食标通与 AI4Network 科研主站](cover.jpg)

从宠物时光机到科研主站，这是我和 Codex 一起做的四个网页。

## 遇见你之前 · 宠物时光机

[项目源码](https://github.com/decadeheart/Pet-Time-Machine) · [在线 Demo](https://www.ai4network.xyz/pet/) · [猫狗样片与项目手记](https://decadeheart.github.io/pet/)

用一张照片生成猫狗的 AI 幼年照或舞蹈视频。在线 Demo 支持 5 秒舞蹈短片，有次数限制，等待时可能展示广告。Windows 本地完整版支持 1–300 秒，模型安装完成后可离线运行。

本地版原创代码采用 Apache-2.0 许可，模型与样片另见[使用说明](https://github.com/decadeheart/Pet-Time-Machine/blob/main/THIRD_PARTY.md)。静态介绍页的代码单独采用 MIT 许可。

## 大猿的小屋 · 家庭 KTV

家里已经有音箱和电视，能不能用手机放伴奏，让朋友们自己点歌？[home-ktv](https://github.com/decadeheart/home-ktv) 用安卓手机播放伴奏，电脑通过 ADB 读取播放进度，歌词显示在大屏上。完整项目按 MIT 许可开源。

本仓库的 [无声演示](https://decadeheart.github.io/vibe/ktv/) 有三段专门写给演示的示例歌词。试着拖动进度、切歌，或送一朵花。演示只用浏览器内的计时器，不向真实房间发送操作，也不需要登录。实际房间在 [AI4Network](https://www.ai4network.xyz/ktv/)，播放依赖已连接的设备。

## 食标通 · 日本食品标签助手

[中日对照样例](https://decadeheart.github.io/vibe/ocr/) 用一盒虚构的牛奶展示常见的日文标签。切换语言只改变页面显示，不会上传图片、调用识别接口或消耗次数。

识别自己的包装照片需要打开独立的[食标通网站](https://ocr.ai4network.xyz/)并登录。免费账户每天可识别 1 次，日本时间零点更新。服务暂时不可用时，仍可查看介绍页中的样例。本仓库只包含静态介绍和样例，不包含食标通服务代码。

## AI4Network · 科研主站

[AI Research Hub](https://www.ai4network.xyz/) 把 AI 资讯、论文和科研资源放在一个可按类别和关键词筛选的目录里。我也在这里写文献管理笔记，整理自己做的工具和社区里的 Vibe Coding 案例。

[主站介绍页](https://decadeheart.github.io/vibe/hub/) 提供四个公开栏目的直达链接。这个仓库只包含静态介绍页，不包含主站的源代码、聚合内容或部署配置。

## 本地预览

在本仓库根目录执行以下命令，在浏览器访问 [本地首页](http://127.0.0.1:8080/)、[本地歌词演示](http://127.0.0.1:8080/ktv/)、[本地标签样例](http://127.0.0.1:8080/ocr/) 或 [本地主站介绍](http://127.0.0.1:8080/hub/)。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

站点使用原生 HTML、CSS 和 JavaScript，无需安装前端依赖。GitHub Pages 从 main 分支根目录发布。复用时记得修改页面内的规范链接、分享预览信息及项目地址。

## 许可范围

- 本仓库的介绍页 HTML、CSS、JavaScript 代码采用 [MIT 许可](LICENSE)。
- 项目名称、品牌、插画、AI 样片和分享图不包含在代码许可中。猫咪照片来自「遇见你之前」的演示样片。
- [Noto Serif SC](fonts/notoserifsc-OFL.txt)、[Noto Sans SC](fonts/notosanssc-OFL.txt) 和 [Playfair Display](fonts/playfairdisplay-OFL.txt) 的字体子集采用各自随附的 SIL Open Font License 1.1。
