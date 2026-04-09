<template>
  <div class="user-center" v-loading="loading">
    <el-card>
      <template #header>
        <span>个人中心</span>
      </template>
      <el-descriptions :column="2" border v-if="userInfo">
        <el-descriptions-item label="用户ID">{{ userInfo.id }}</el-descriptions-item>
        <el-descriptions-item label="用户名">{{ userInfo.username }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ userInfo.phone }}</el-descriptions-item>
        <el-descriptions-item label="用户积分">
          <span class="points">{{ userInfo.points }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="账号状态">
          <el-tag :type="userInfo.status === 1 ? 'success' : 'danger'">
            {{ userInfo.status === 1 ? '正常' : '禁用' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="注册时间">{{ userInfo.createTime }}</el-descriptions-item>
      </el-descriptions>
      <div class="action-bar">
        <el-button type="primary" @click="handleLogout">退出登录</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '../stores/user'

const router = useRouter()
const userStore = useUserStore()
const loading = ref(false)

const userInfo = ref(null)

const loadUserInfo = async () => {
  loading.value = true
  try {
    userInfo.value = await userStore.fetchUserInfo()
  } catch (error) {
    ElMessage.error('加载用户信息失败')
  } finally {
    loading.value = false
  }
}

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}

onMounted(() => {
  loadUserInfo()
})
</script>

<style scoped>
.user-center {
  max-width: 800px;
  margin: 0 auto;
}

.points {
  color: #f5576c;
  font-size: 18px;
  font-weight: bold;
}

.action-bar {
  margin-top: 20px;
  text-align: right;
}
</style>