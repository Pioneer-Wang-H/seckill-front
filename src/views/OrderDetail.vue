<template>
  <div class="order-detail" v-loading="loading">
    <el-card v-if="order">
      <template #header>
        <span>订单详情</span>
      </template>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="订单号">{{ order.orderNo }}</el-descriptions-item>
        <el-descriptions-item label="订单状态">
          <el-tag :type="getStatusType(order.status)">{{ order.statusName }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="商品名称">{{ order.productName }}</el-descriptions-item>
        <el-descriptions-item label="商品单价">¥{{ order.price }}</el-descriptions-item>
        <el-descriptions-item label="购买数量">{{ order.quantity }}</el-descriptions-item>
        <el-descriptions-item label="订单金额">
          <span class="total-amount">¥{{ order.totalAmount }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="下单时间">{{ order.createTime }}</el-descriptions-item>
        <el-descriptions-item label="支付时间">{{ order.payTime || '-' }}</el-descriptions-item>
      </el-descriptions>
      <div class="action-bar">
        <el-button @click="$router.back()">返回</el-button>
        <el-button type="danger" v-if="order.status === 1" @click="handleCancel">取消订单</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getOrderDetail, cancelOrder } from '../api/order'

const route = useRoute()
const router = useRouter()
const loading = ref(false)
const order = ref(null)

const getStatusType = (status) => {
  const map = { 1: 'success', 2: 'warning', 3: 'info' }
  return map[status] || ''
}

const loadOrder = async () => {
  loading.value = true
  try {
    const res = await getOrderDetail(route.params.id)
    order.value = res.data
  } catch (error) {
    ElMessage.error('加载订单详情失败')
  } finally {
    loading.value = false
  }
}

const handleCancel = async () => {
  try {
    await ElMessageBox.confirm('确认取消该订单？', '提示')
    await cancelOrder(order.value.id)
    ElMessage.success('订单已取消')
    loadOrder()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '取消失败')
    }
  }
}

onMounted(() => {
  loadOrder()
})
</script>

<style scoped>
.total-amount {
  color: #f5576c;
  font-size: 18px;
  font-weight: bold;
}

.action-bar {
  margin-top: 20px;
  text-align: right;
}
</style>