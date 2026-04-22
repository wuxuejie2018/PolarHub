export interface InstallMethod {
  platform: string;
  icon: string;
  steps: string;
  configSteps: string;
}

export const installMethods: InstallMethod[] = [
  {
    platform: "LobeHub",
    icon: "lobehub",
    steps: "1. 在 LobeHub 市场打开此 Skill.\n2. 点击安装将其添加到你的工作区.\n3. 开启新的聊天以使用该 Skill.",
    configSteps: "- 打开 **LobeHub Desktop** 应用\n- 前往 **Settings** - **Skill Settings** - **Custom Skills**\n- 点击 **Quick Import JSON Configuration**\n- 复制并粘贴服务器配置到文本框中,然后安装",
  },
  {
    platform: "Claude Desktop",
    icon: "claude",
    steps: "1. 下载 Skill 包.\n2. 将其解压到本地 Claude Skills 目录.\n3. 重启 Claude Code(或开启新会话).",
    configSteps: "- 打开 **Claude Desktop** 应用\n- 前往 **设置**,然后选择 **开发者**\n- 点击 **编辑配置**\n- 打开 **claude_desktop_config.json** 文件\n- 复制并粘贴服务器配置到现有文件中,然后保存",
  },
  {
    platform: "VS Code",
    icon: "vscode",
    steps: "1. 下载 Skill 包.\n2. 将其解压到工作区级别的 Skills 目录.\n3. 重新加载 VS Code 窗口以应用.",
    configSteps: "- 打开 VS Code\n- 打开命令面板(`Ctrl+Shift+P` / `Cmd+Shift+P`)\n- 输入 **MCP: Add Server** 并选择它\n- 选择添加到工作区或用户设置\n- 复制并粘贴服务器配置",
  },
  {
    platform: "Cursor",
    icon: "cursor",
    steps: "1. 下载 Skill 包.\n2. 将其解压到本地 Cursor Skills 目录.\n3. 重启 Cursor(或重新加载窗口)使 Skill 可用.",
    configSteps: "- 导航到 **设置**,然后选择 Cursor 设置\n- 在左侧选择 **MCP**\n- 点击右上角的 **添加新的全局 MCP 服务器**\n- 复制并粘贴服务器配置到现有文件中,然后保存",
  },
  {
    platform: "Cline",
    icon: "cline",
    steps: "1. 下载 Skill 包.\n2. 将其解压到本地 Cline Skills 目录.\n3. 重新加载工作区,以便 Cline 索引新的 Skill.",
    configSteps: "- 打开安装了 Cline 扩展的 VS Code\n- 点击侧边栏中的 Cline 图标\n- 从下拉菜单中选择 **MCP Servers**\n- 在 **Remote Servers** 标签页中,输入服务器名称和您的 MCP 服务器 URL\n- 点击 **Add Server** 进行连接",
  },
  {
    platform: "Codex",
    icon: "codex",
    steps: "1. 在终端中运行下面的安装命令.\n2. Skill 将被下载到本地 Codex Skills 目录中.\n3. 重启 Codex(或开启新会话)以使用 Skill.",
    configSteps: "Codex Skills 存储在 ~/.agents/skills/ 目录中.\n运行安装命令以自动下载并设置 Skill.",
  },
  {
    platform: "OpenAI",
    icon: "openai",
    steps: "1. 在 OpenAI 应用或开发环境中配置.\n2. 在 Responses API 中添加 MCP 工具配置.\n3. 设置 server_url 和认证信息.",
    configSteps: "- 打开您的 **OpenAI 应用** 或开发环境\n- 在 **Responses API** 中配置 MCP 工具\n- 在 API 请求的 **tools** 数组中添加 MCP 块\n- 设置 **server_url** 为您的 MCP 服务器端点\n- 包含认证所需的头部信息(API 密钥,令牌等)\n- 使用 `allowed_tools` 参数限制暴露的工具\n- 设置 `require_approval` 来控制工具执行审批",
  },
];
