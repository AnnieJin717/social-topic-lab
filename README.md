# 选题林 Topic Grove

[中文](#中文) · [English](#english)

## 中文

**一个面向社会科学初学者的中英双语选题工作台。** 从一条生活观察、一个关心的社会议题或一段阅读笔记出发，逐步形成一个有学理依据、可以调查、也有现实意义的研究问题。

[评委快速体验](#评委快速体验) · [功能一览](#功能一览) · [本地运行](#本地运行) · [部署到-render](#部署到-render)

## 项目背景

社会科学课程中的选题常卡在两步。学生能说出自己对什么感兴趣，却难以说明究竟要比较谁、解释什么差异。即使写出了研究问题，也可能找不到可接触的调查对象或能检验解释的材料。选题林把这些判断放进同一个流程，让学生边填、边看、边改，并把阶段性成果留在自己的树林里。

项目借鉴赵鼎新关于质性社会学研究的**差异性发问**思路。以课堂参与为例，从「学生的课堂参与」继续追问「为什么同一个学生在课堂上保持沉默，却在课后主动向老师提问？」接下来就可以明确比较情境、提出不同解释，并判断哪些访谈或观察材料可以区分它们。[赵鼎新《质性社会学研究的差异性发问和发问艺术》](https://m.thepaper.cn/newsDetail_forward_22302258)

## 评委快速体验

本地运行后，点首页的 **「试走一个选题示例」**。示例以「课堂参与」为主题，几分钟即可走完整个流程。

1. **拆分问题。** 查看研究对象和暂定问题，展开差异性发问提示，了解比较对象、机制解释、替代解释和待检验预设如何对应。
2. **填写小调查并查看测评。** 拖动手柄给研究动机排序，选择预期成果。试着在理论栏写下「印象管理」，查看三维测评如何结合该理论给出下一步建议。配置模型后，可再点「请导师评估选题」。
3. **生成选题卡并种树。** 核对研究对象、研究问题和理论框架，点「种进我的树林」。一棵树苗会出现在林地里，点击木牌即可回看选题。
4. **找森林伙伴试问一句。** 从林地打开选题，点「找伙伴聊聊」，选择「访谈试演」。发送一条试问后，可以生成访谈提纲参考卡；也可以切换到「资料分析」，粘贴材料或添加本地文本。
5. **切换语言。** 点右上角 **English / 中文** 可切换界面与内置示例。接入模型时，导师按所选语言回复。已写下的内容和既有对话保留原文。

## 功能一览

| 入口 | 可以做什么 | 可保存的成果 |
| --- | --- | --- |
| 记一张观察卡 | 记录人物、场景和观察，获取把观察转成问题的建议。 | 观察卡，可带入选题流程 |
| 种一棵选题树 | 从个人经验、文献与理论、社会学分支或现实议题出发。填写对照情境、候选解释和证据，在小调查中拖动排列研究动机，选择成果类型，补充可接触的材料、现实关切与可选理论。 | 选题总结卡 |
| 和森林伙伴聊聊 | 根据已选主题进行访谈试演或资料分析，可粘贴材料或添加 TXT、Markdown 文件。 | 访谈提纲参考卡 |
| 随便逛逛 | 从教育、家庭、青年、劳动等社会学分支浏览示例问题、论坛报道与征文信息，可把方向带入选题。 | 预填选题草稿 |
| 我的树林 | 在互动林地里查看或删除选题树，也可以集中查看观察卡和访谈提纲。 | 个人选题记录 |

### 三维测评

- **学理性（Sociological Grounding）**关注选题是否明确了可比较的对象或情境，并提出能解释差异的机制、概念或理论。
- **调查可行性（Research Feasibility）**关注研究对象是否明确、证据能否取得、差异能否观察。
- **现实意义（Real-World Significance）**关注问题来自什么具体现象、关系到谁、为什么值得研究。

基础测评展示三项材料的填写情况，并提示下一步可以补什么。启用模型后，导师会结合实际输入、预期成果和研究动机提出建议。填写了理论时，也会说明它能解释什么，以及可用哪些材料检验。

### 三位森林伙伴

| 角色 | 辅导方式 |
| --- | --- |
| 探索者 Explorer | 从现有想法出发，提供两个不同视角，让学生选择想深入的方向。 |
| 质疑者 Skeptic | 保留有价值的部分，挑出一个最需要检验的预设或可行性问题，并给出缩小范围或补证据的办法。 |
| 指导老师 Research Mentor | 判断研究进展，安排下一个能完成的思考动作，帮助学生逐步形成判断。 |

## 本地运行

需要 **Node.js 22 或更新版本**与 npm。在仓库根目录运行：

```bash
npm ci
npm start
```

打开 [http://localhost:3000](http://localhost:3000)。没有模型密钥时，仍可体验选题、基础测评、树林和本地模拟对话。也可以用浏览器直接打开 [`workbench.html`](workbench.html) 查看离线界面。

要启用 AI，在启动 Node 的环境中设置 `DEEPSEEK_API_KEY`。部署时可直接使用 Render 的环境变量面板。

## 部署到 Render

1. 把完整项目提交到 GitHub，确认仓库根目录包含 `package.json`、`package-lock.json`、`server.mjs`、`studio.mjs`、`workbench.html` 和 `forest-partners.mjs`。
2. 在 Render 创建 **Web Service**，连接 GitHub 仓库，并选择包含上述文件的分支。
3. 按下表设置运行环境和命令。
4. 在 **Environment** 中添加模型密钥及所需变量，然后部署。部署成功后，打开服务提供的 `onrender.com` 网址。密钥只保存在服务端环境变量中。

| Render 设置 | 值 |
| --- | --- |
| Runtime / Language | Node |
| Root Directory | 项目文件在仓库根目录时留空 |
| Build Command | `npm ci` |
| Start Command | `npm start` |

| 环境变量 | 用途 |
| --- | --- |
| `DEEPSEEK_API_KEY` | 启用 DeepSeek 导师时填写 |
| `DEEPSEEK_BASE_URL` | 可选。默认 `https://api.deepseek.com` |
| `DEEPSEEK_MODEL` | 可选。官方 DeepSeek 接口默认使用 `deepseek-flash` |
| `DAILY_CALL_LIMIT` | 可选。进程内每日 AI 调用上限，默认 100 次 |
| `PORT` | 服务读取 Render 提供的端口。本地默认 3000 |

使用其他 OpenAI 兼容服务时，可以使用 `OPENAI_API_KEY`、`OPENAI_BASE_URL` 和 `OPENAI_MODEL` 指定凭据、接口地址和模型。配置了 DeepSeek 密钥时，服务优先使用 DeepSeek 配置。

部署后可访问站点的 `/api/health` 检查 Node 服务。返回 `mentorConfigured: true` 表示服务已读到密钥。再到「和森林伙伴聊聊」发送一条消息，验证模型能实际回复。

[Render Web Service 部署文档](https://render.com/docs/web-services)

## 实现与数据

- **前端**使用原生 HTML、CSS 和 JavaScript。`workbench.html` 包含工作台、双语界面、插图与本地交互。
- **服务端**使用 Node.js HTTP 服务。`server.mjs` 启动 `studio.mjs`，由后者提供页面、模型接口和健康检查。三位导师的角色提示词见 [`forest-partners.mjs`](forest-partners.mjs)。
- **数据保存**通过浏览器本地存储完成。选题、观察卡、访谈提纲与对话记录随当前浏览器和访问地址保存。使用 AI 时，本轮选题、对话和带入的材料会发送给配置的模型服务。建议比赛演示使用内置示例材料。

---

## English

**Topic Grove is a bilingual research-question workspace for students who are new to the social sciences.** Start with an everyday observation, a social issue you care about, or a reading note. Develop it into a research question grounded in scholarship, feasible to investigate, and relevant to a real-world concern.

[Quick walkthrough for judges](#quick-walkthrough-for-judges) · [Features](#features) · [Run locally](#run-locally) · [Deploy to Render](#deploy-to-render)

### Project background

Students in social science courses often get stuck at two points when choosing a topic. They can describe what interests them, but may struggle to identify whom to compare or what difference they want to explain. Even after drafting a question, they may have trouble reaching participants or finding evidence to test their explanation. Topic Grove brings these decisions into one workflow so students can draft, review, and revise as they go, then save their progress in My Grove.

The project draws on Zhao Dingxin’s **variation-oriented questioning** in qualitative sociology. Take classroom participation. A broad topic such as “student participation in class” can lead to a question like “Why does the same student stay silent in class but approach the instructor with questions afterward?” Students can then specify the settings they want to compare, propose alternative explanations, and identify what interview or observational evidence might help distinguish between them. [Zhao Dingxin’s article on variation-oriented questioning in qualitative sociology (Chinese)](https://m.thepaper.cn/newsDetail_forward_22302258)

### Quick walkthrough for judges

After starting the app locally, click **Walk through an example** on the home page. The classroom participation example takes a few minutes to complete.

1. **Frame the question.** Review the research subject and tentative question. Expand the prompts for asking about variation to see how the comparison, proposed mechanism, alternative explanation, and assumptions to test fit together.
2. **Complete the Research Check-in and view the assessment.** Drag the handles to rank your motivations and choose an intended outcome. Enter “impression management” in the theory field to see how the three-dimension assessment uses it to suggest a next step. With a model configured, you can also click **Ask the mentor to assess this topic**.
3. **Create a Topic Card and plant it.** Review the research subject, question, and theoretical framework, then click **Plant in My Grove**. A sapling appears in the grove. Click its nameplate to reopen the topic.
4. **Try a question with a guide.** Open a topic in My Grove, click **Talk to a guide**, and choose **Interview Practice**. Send a practice question to create a sample interview guide. You can also switch to **Material Analysis** and paste an excerpt or add a local text file.
5. **Switch languages.** Use **English / 中文** in the top right to switch the interface and built-in examples. When a model is connected, the guides reply in the selected language. Existing drafts and conversations retain their original wording.

### Features

| Entry point | What you can do | What you can save |
| --- | --- | --- |
| Write an Observation Card | Record people, settings, and observations, and get suggestions for turning an observation into a question. | An observation card you can bring into the topic workflow |
| Plant a Topic Tree | Start from personal experience, literature and theory, a sociology subfield, or a real-world issue. Describe contrasting settings, candidate explanations, and evidence. Rank your motivations by dragging, choose an intended outcome, and add accessible materials, real-world concerns, and an optional theory. | A Topic Card |
| Talk to the Grove Guides | Rehearse an interview or analyze materials for your selected topic. Paste text or attach a TXT or Markdown file. | A sample interview guide |
| Explore Topics | Browse sample questions, forum coverage, and calls for papers in areas such as the sociology of education, family, youth, and work. Carry an idea into the topic workflow. | A prefilled topic draft |
| My Grove | Open or delete topic trees in an interactive grove. View your observation cards and interview guides in one place. | Your personal topic records |

#### Three-Dimension Assessment

- **Sociological Grounding** asks whether the topic identifies comparable cases or settings and proposes a mechanism, concept, or theory that could explain the difference.
- **Research Feasibility** asks whether the research subject is clear, the evidence is accessible, and the difference is observable.
- **Real-World Significance** asks what concrete phenomenon prompted the question, whom it affects, and why it is worth studying.

The basic assessment shows what you have filled in across the three dimensions and suggests what to add next. When a model is enabled, the mentor offers feedback based on your input, intended outcome, and research motivations. If you include a theory, the mentor also explains what it might account for and what evidence could be used to test it.

#### The three Grove Guides

| Role | How the guide helps |
| --- | --- |
| Explorer | Builds on your idea and offers two perspectives so you can choose which one to pursue. |
| Skeptic | Identifies what is worth keeping, then focuses on one assumption or feasibility issue that needs testing. Suggests a way to narrow the scope or gather more evidence. |
| Research Mentor | Assesses your progress and gives you one manageable next step to help you form your own judgment. |

### Run locally

Requires **Node.js 22 or later** and npm. Run the following at the repository root.

```bash
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). The topic workflow, basic assessment, grove, and simulated conversations work without a model API key. To explore the offline interface, open [`workbench.html`](workbench.html) directly in a browser.

To enable AI features, set `DEEPSEEK_API_KEY` in the environment where you start Node. When deploying, set it in Render’s environment variable panel.

### Deploy to Render

1. Commit the full project to GitHub. Check that the repository root includes `package.json`, `package-lock.json`, `server.mjs`, `studio.mjs`, `workbench.html`, and `forest-partners.mjs`.
2. Create a **Web Service** in Render. Connect the GitHub repository and select the branch containing those files.
3. Apply the runtime and commands below.
4. Add your model API key and any other required variables under **Environment**, then deploy. Once deployment succeeds, open the service’s `onrender.com` URL. Store the key in server-side environment variables.

| Render setting | Value |
| --- | --- |
| Runtime / Language | Node |
| Root Directory | Leave blank if the project files are at the repository root |
| Build Command | `npm ci` |
| Start Command | `npm start` |

| Environment variable | Purpose |
| --- | --- |
| `DEEPSEEK_API_KEY` | Required to enable the DeepSeek guides |
| `DEEPSEEK_BASE_URL` | Optional. Defaults to `https://api.deepseek.com` |
| `DEEPSEEK_MODEL` | Optional. Defaults to `deepseek-flash` when using the official DeepSeek endpoint |
| `DAILY_CALL_LIMIT` | Optional. Daily AI request limit per process. Defaults to 100 |
| `PORT` | The service uses the port supplied by Render. The local default is 3000 |

For another OpenAI-compatible provider, set `OPENAI_API_KEY`, `OPENAI_BASE_URL`, and `OPENAI_MODEL` to specify the credentials, endpoint, and model. If a DeepSeek API key is configured, the service gives precedence to the DeepSeek settings.

After deploying, open `/api/health` on your site to check the Node service. A response containing `mentorConfigured: true` means the server has read an API key. To verify that the model can respond, send a message from **Talk to the Grove Guides**.

[Render Web Service deployment documentation](https://render.com/docs/web-services)

### Implementation and data

- **Frontend.** The workspace uses plain HTML, CSS, and JavaScript. `workbench.html` contains the bilingual interface, illustrations, and local interactions.
- **Backend.** `server.mjs` starts `studio.mjs`, a Node.js HTTP service that serves the page, model API, and health endpoint. The prompts for the three guides are in [`forest-partners.mjs`](forest-partners.mjs).
- **Data storage.** Topics, observation cards, interview guides, and conversations use local storage in the current browser and site origin. With AI enabled, the topic, conversation, and materials supplied for the current request are sent to the configured model provider. Use the built-in sample materials for the competition demo.
