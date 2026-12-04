# RallyTT 项目网站（本地私有草稿）

目前仅保存在本机，没有上传、部署或公开。页面的 noindex 不是访问控制；本地保存及预览服务只监听 127.0.0.1，保证当前不对外提供服务。

## 预览

可以直接双击 index.html，或双击「预览网站.command」启动完整本地预览。也可以在此目录运行 `node preview.mjs`，然后打开 http://127.0.0.1:8027/ 。此预览支持 MP4 分段读取和拖动进度；按 Ctrl+C 停止。

## 当前内容顺序

1. 标题、AAAI 2027 Main Conference、四位作者及四个资源入口。
2. 总视频：assets/overview.mp4，来自用户提供的 real_authors 视频；只调整 MP4 索引位置以便网页加载，没有重新编码或剪辑。
3. Abstract。
4. Data Collection：数据概况、动捕服实拍视频占位、设备穿戴图和介绍、采集流程图和介绍。
5. Multi-Skill Humanoid Control：用户指定的控制流程图、两个 single-skill 视频占位、一个 17-skill 视频占位。
6. Interaction Modeling：模型介绍、pipeline 图占位、对打视频占位。
7. BibTeX。

## 后续填写：content.js

修改后保存并刷新浏览器即可。

- `resources`：Paper、Supplementary、Dataset、Code 四个链接。前两个为当前论文的本地 PDF 副本，后两个未填，暂不可点击。
- `overview.src` / `overview.poster`：总视频和封面。
- `collection.video.src`：穿戴动捕服打球的实拍视频，用户暂未找到，保持空白。
- `collection.equipment` / `equipmentParagraphs`：穿戴设备配图及介绍。
- `collection.protocol` / `protocolParagraphs`：收集流程配图及介绍。
- `control.pipeline.src`：多技能控制流程图，已连接 assets/control-pipeline.png。
- `control.singleSkillDemos`：两个单技能视频位置；可复制数组条目增加位置。
- `control.multiSkillDemo.src`：17-skill 视频。
- `interaction.pipeline.src`：交互模型 pipeline 图。
- `interaction.rallyDemo.src`：对打视频。
- `authors`：姓名、个人主页及通讯作者标记；单位统一为 Great Bay University。

将新视频或图片放到 assets/，然后将 src 填为 `assets/文件名.mp4` 或 `assets/文件名.png`。视频建议使用 H.264/AAC MP4，可选 poster 封面。留空会显示占位区，不会出现损坏的播放器。

## 原始素材及备份

用户提供的桌面截图直接复制进 assets/，保留原图；正文 Figures/fig3.png 复制为 assets/control-pipeline.png。点击网页中的配图可以查看原尺寸。原始文件没有修改。

本次修改前的网页代码备份位于项目的 tmp/website-before-media-20261203/。

files/paper.pdf 与 files/supplementary.pdf 是当前论文的独立副本；后续论文修改后请同步替换。

未来确认全部内容后再决定公开或部署。当前无远程仓库、自动部署、第三方统计或外部字体服务依赖（Noto Sans 字体随站点本地保存）。
