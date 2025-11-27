# 部署指南 - GitHub + Netlify

本指南将帮助你将这个项目部署到 GitHub 并通过 Netlify 发布到互联网。

## 第一步：上传到 GitHub

### 1. 初始化 Git 仓库（如果还没有）

在项目根目录打开终端（PowerShell），执行：

```bash
git init
```

### 2. 添加所有文件

```bash
git add .
```

### 3. 提交文件

```bash
git commit -m "初始提交：瑞幻GEO优化工具站"
```

### 4. 在 GitHub 上创建仓库

1. 访问 [GitHub](https://github.com) 并登录
2. 点击右上角的 `+` 号，选择 `New repository`
3. 填写仓库信息：
   - Repository name: `ruihuan-geo-tool` （或你喜欢的名字）
   - Description: `瑞幻GEO优化工具站 - 免费版`
   - 选择 `Public` 或 `Private`
   - **不要**勾选 "Initialize this repository with a README"
4. 点击 `Create repository`

### 5. 连接本地仓库到 GitHub

GitHub 会显示命令，类似这样：

```bash
git remote add origin https://github.com/你的用户名/ruihuan-geo-tool.git
git branch -M main
git push -u origin main
```

将这些命令复制到终端执行。

## 第二步：部署到 Netlify

### 方法一：通过 Netlify 网站（推荐）

1. **访问 Netlify**
   - 打开 [https://www.netlify.com](https://www.netlify.com)
   - 点击 `Sign up` 注册账号（可以用 GitHub 账号登录）

2. **导入项目**
   - 登录后，点击 `Add new site` → `Import an existing project`
   - 选择 `GitHub` 授权 Netlify 访问你的 GitHub
   - 找到你刚创建的仓库，点击 `Import`

3. **配置部署**
   - Build command: 留空（静态网站不需要构建）
   - Publish directory: `.` 或留空
   - 点击 `Deploy site`

4. **等待部署完成**
   - Netlify 会自动开始部署
   - 部署完成后，你会看到一个随机生成的域名，例如：`https://amazing-app-123456.netlify.app`

5. **自定义域名（可选）**
   - 在站点设置中，你可以修改为自定义域名
   - 点击 `Domain settings` → `Options` → `Edit site name`

### 方法二：通过 Netlify CLI

如果你想用命令行部署：

```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 登录
netlify login

# 部署
netlify deploy --prod
```

## 第三步：更新部署（以后需要修改时）

每次修改代码后，只需：

```bash
git add .
git commit -m "更新描述"
git push
```

Netlify 会自动检测到 GitHub 的更新并重新部署！

## 注意事项

- ✅ 所有文件都已经准备好，可以直接部署
- ✅ 这是一个纯静态网站，不需要构建过程
- ✅ Netlify 会自动处理 HTTPS 证书
- ✅ 支持自定义域名

## 故障排除

**问题：页面显示 404**
- 确保 `index.html` 在根目录
- 检查 Netlify 的发布目录设置

**问题：样式或脚本不加载**
- 检查文件路径是否正确（使用相对路径）
- 确保所有 `.css` 和 `.js` 文件都在正确位置

**问题：GitHub 推送失败**
- 确保已正确添加远程仓库：`git remote -v`
- 检查 GitHub 访问权限

祝你部署顺利！🚀

