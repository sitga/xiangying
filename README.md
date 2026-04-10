# 品牌企业官网

基于 Vue 3 + TypeScript + Vite + Pinia + Vue Router + Tailwind CSS 开发的响应式品牌企业官网。

## 技术栈

- **核心框架**: Vue 3 + TypeScript + 组合式API
- **构建工具**: Vite 5
- **状态管理**: Pinia
- **路由管理**: Vue Router 4
- **样式方案**: Tailwind CSS
- **开发语言**: TypeScript

## 项目特性

### 核心功能
- ✅ 响应式设计，完美适配PC/平板/手机
- ✅ 导航栏吸顶固定效果
- ✅ 页面平滑滚动
- ✅ Banner轮播图（自动播放）
- ✅ 产品分类筛选
- ✅ 产品搜索功能
- ✅ 新闻分页加载
- ✅ 在线留言表单（字段验证）

### 页面模块
1. **首页** - Banner轮播、优势展示、热门产品、最新资讯
2. **公司简介** - 企业介绍、发展历程、核心价值观、企业荣誉
3. **产品中心** - 产品分类、搜索筛选、排序功能
4. **新闻资讯** - 新闻列表、分类筛选、分页加载
5. **联系我们** - 联系方式、在线咨询表单、地图展示
6. **在线留言** - 留言表单、留言展示、表单验证

### 视觉效果
- ✅ 骨架屏加载效果
- ✅ Hover动画效果
- ✅ 页面淡入淡出过渡
- ✅ 图片懒加载
- ✅ 现代化极简UI设计

## 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

访问 http://localhost:3000 查看项目

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

## 项目结构

```
brand-enterprise-website/
├── public/                 # 静态资源
├── src/
│   ├── assets/            # 样式文件
│   │   └── main.css       # 全局样式
│   ├── components/        # 公共组件
│   │   ├── Navbar.vue     # 导航栏
│   │   ├── Footer.vue     # 页脚
│   │   ├── Carousel.vue   # 轮播图
│   │   ├── ProductCard.vue# 产品卡片
│   │   ├── NewsCard.vue   # 新闻卡片
│   │   ├── SkeletonCard.vue# 骨架屏
│   │   └── Pagination.vue # 分页组件
│   ├── router/            # 路由配置
│   │   └── index.ts
│   ├── stores/            # 状态管理
│   │   ├── app.ts         # 应用状态
│   │   ├── product.ts     # 产品状态
│   │   ├── news.ts        # 新闻状态
│   │   └── message.ts     # 留言状态
│   ├── types/             # 类型定义
│   │   └── index.ts
│   ├── views/             # 页面组件
│   │   ├── Home.vue       # 首页
│   │   ├── About.vue      # 公司简介
│   │   ├── Products.vue   # 产品中心
│   │   ├── News.vue       # 新闻资讯
│   │   ├── Contact.vue    # 联系我们
│   │   └── Message.vue    # 在线留言
│   ├── App.vue            # 根组件
│   └── main.ts            # 入口文件
├── index.html             # HTML模板
├── package.json           # 项目配置
├── tailwind.config.js     # Tailwind配置
├── postcss.config.js      # PostCSS配置
├── vite.config.ts         # Vite配置
└── tsconfig.json          # TypeScript配置
```

## 响应式断点

项目使用 Tailwind CSS 的响应式断点：

- `sm`: 640px（手机横屏）
- `md`: 768px（平板）
- `lg`: 1024px（桌面）
- `xl`: 1280px（大屏桌面）

## 主要组件说明

### Navbar 导航栏
- 固定在页面顶部
- 滚动时背景变化
- 移动端汉堡菜单
- 响应式设计

### Carousel 轮播图
- 自动播放（5秒间隔）
- 左右切换按钮
- 底部指示器
- 平滑过渡动画

### ProductCard 产品卡片
- 图片懒加载
- 错误图片处理
- Hover缩放效果
- 价格/日期显示

### Pagination 分页
- 首页/末页按钮
- 上一页/下一页按钮
- 页码显示
- 当前页高亮

## 表单验证

在线留言表单包含完整的字段验证：

- **姓名**: 必填，至少2个字符
- **电话**: 必填，符合手机号格式
- **邮箱**: 必填，符合邮箱格式
- **留言内容**: 必填，10-500字符

## 部署说明

### 构建优化
项目已配置以下优化：
- 路由懒加载
- 代码分割（vendor chunk）
- 图片懒加载
- 生产环境移除 sourcemap

### 部署步骤
1. 执行 `npm run build` 构建项目
2. 将 `dist` 目录部署到服务器
3. 配置服务器重定向到 index.html（支持 history 模式路由）

### Nginx 配置示例
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## 开发建议

1. 使用 VS Code 并安装以下插件：
   - Volar (Vue 3支持)
   - Tailwind CSS IntelliSense
   - TypeScript Vue Plugin (Volar)

2. 代码规范：
   - 使用组合式API
   - 使用 TypeScript 类型注解
   - 遵循 Vue 3 风格指南

## License

MIT
