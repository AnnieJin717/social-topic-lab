# 选题林更新

把压缩包解压到现有仓库根目录，再提交解压后的文件。保留仓库中其他文件，包括已有的旧版目录。新首页由 workbench.html 提供。/legacy 可打开全屏版工作台，旧版资料在原域名、原浏览器中读取。

本地需要 Node.js 22 或更新版本。运行 npm ci 和 npm start，然后访问 http://localhost:3000。Render 使用 Node Web Service，构建命令 npm ci，启动命令 npm start。如果已有启动命令是 node studio.mjs，也可以继续使用。

服务器读取 DEEPSEEK_API_KEY、DEEPSEEK_MODEL、DEEPSEEK_BASE_URL。也兼容旧的 OPENAI_API_KEY、OPENAI_MODEL、OPENAI_BASE_URL。沿用已验证可用的服务地址和模型名。使用 OpenAI 兼容的其他服务时，显式设置地址和模型。密钥只在 Render 环境变量中配置。DAILY_CALL_LIMIT 控制新旧入口共用的每日调用上限。GET /api/health 可检查配置状态，真实模型可用性请用一次导师对话验证。

forest-partners.mjs 保存三位导师的角色提示词和任务指令。无密钥时可以用本地演示。访问线上模式时，发送的选题、对话和本次带入的文档文字会传给配置的模型。直接双击 workbench.html 可以离线看新界面。
