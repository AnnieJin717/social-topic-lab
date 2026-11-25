# 社科选题实验室 · 深绿导师版
本项目包含完整网页和 Node.js 后端。队友通过网址使用。网站维护者在服务器配置模型密钥，网页中没有密钥输入框。

## 在 GitHub 和 Render 部署
1. 解压项目。在 GitHub 创建一个新仓库，可设为 Private。使用 Add file → Upload files，把解压目录里面的文件和 public 文件夹一起上传，点击 Commit changes。仓库首页应看到 server.mjs、package.json、package-lock.json 和 public/index.html。不要把 ZIP 本身上传为项目。
2. 在 Render Dashboard 选择 New → Web Service，连接刚才的 GitHub 仓库。若仓库不在列表，检查 Render 的 GitHub App 是否获准读取这个仓库。
3. Language 选 Node，Branch 选实际分支，通常是 main。上述文件在仓库顶层时，Root Directory 留空。Build Command 填 npm ci，Start Command 填 npm start。服务名可自行指定，实例规格按账户实际选项选择。服务启动后 Render 自动分配 PORT。
4. 在 Environment Variables 中添加 OPENAI_API_KEY，值为你自己在模型服务商创建的 API 密钥。默认使用 OpenAI。OPENAI_MODEL 可选，默认 gpt-4o-mini；若账户没有权限，改成自己可调用的 Chat Completions 模型。请勿将密钥放入 HTML、README、GitHub 或聊天。
5. 点击 Deploy Web Service。看到 Live 后打开 Render 为你生成的网址。后续改环境变量时，在 Environment 保存并重新部署。
6. 在首页输入「为什么年轻人都不愿意走亲戚？」并点击「检查经验线索」，再点「请 AI 导师反馈」。页面先显示「导师阅读中」，随后出现「针对当前材料的反馈」。本地六项规则的即时反馈可单独使用。把实际生成的网址发给队友即可。
   
## 可选设置
| 环境变量 | 用途 |
|---|---|
| OPENAI_BASE_URL | 其他兼容服务商的 HTTPS API 基础地址，通常以 /v1 结尾。后端自动追加 /chat/completions。密钥只应配给签发它的可信服务商。 |
| OPENAI_MODEL | 该服务商提供给你且兼容 messages、max_tokens 参数的具体模型 ID。 |
| DAILY_CALL_LIMIT | 每个服务进程每天允许尝试的模型请求次数，默认 100；UTC 零点更新，重启会重置，最多同时处理 3 次。 |
   
这个版本按小组演示设计。持有网址的人都能调用，费用记在密钥所属 API 账户上。进程限额适合单实例演示；公开推广时应另配用户身份、持久化额度与服务商支出控制。每次只在点击 AI 按钮后发送当次表单材料；学生的草稿和归档保存在本机浏览器中。更换网址不会自动携带旧站草稿，可在旧版导出手记。
   
## Windows 本地试跑（可跳过）
先安装 Node.js 22 或更新版本。在解压目录打开 PowerShell，运行 npm start，在浏览器访问 http://localhost:3000 。可直接测试表单；需要本地模型反馈时，在启动前通过系统环境变量设置 OPENAI_API_KEY，重新打开终端再运行。直接双击 public/index.html 无法启动后端。
   
## 常见情况
- “网站尚未配置模型密钥”：核对 Render 变量名后保存并重新部署。
- “模型服务拒绝请求”：检查密钥和模型是否属于同一服务商、模型权限及基础地址。
- “模型服务限流或余额不足”：检查 API 平台账单、额度、速率限制。网站的调用次数上限和服务商限额分开计算。
- npm 提示找不到 package.json：检查 GitHub 仓库目录层级和 Render 的 Root Directory。
   
[Render Web Service 部署](https://render.com/docs/deploy-node-express-app) · [Render 环境变量](https://render.com/docs/configure-environment-variables) · [OpenAI API Keys](https://platform.openai.com/api-keys)
