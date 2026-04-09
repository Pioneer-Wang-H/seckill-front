# Seckill Front

秒杀系统前端，基于 Vue 3 + Vite 构建。

## 技术栈

- Vue 3
- Vite 5
- Element Plus
- Pinia (状态管理)
- Vue Router
- Axios

## 运行项目

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 项目结构

```
src/
├── api/          # API 接口封装
├── stores/       # Pinia 状态管理
├── views/        # 页面组件
├── router/       # 路由配置
├── utils/        # 工具函数
└── layout/       # 布局组件
```

## 功能模块

- 用户登录/注册
- 商品列表/详情
- 秒杀活动
- 订单管理
