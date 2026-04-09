<template>
  <div class="seckill-detail" v-loading="loading">
    <el-card v-if="seckill">
      <el-row :gutter="40">
        <el-col :span="10">
          <div class="image-container">
            <img :src="seckill.imageUrl || '/placeholder.png'" />
            <div class="seckill-tag">限时秒杀</div>
          </div>
        </el-col>
        <el-col :span="14">
          <h2>{{ seckill.productName }}</h2>
          <div class="price-section">
            <div class="price-item">
              <span class="label">秒杀价</span>
              <span class="value seckill-price">¥{{ seckill.seckillPrice }}</span>
            </div>
            <div class="price-item">
              <span class="label">原价</span>
              <span class="value original-price">¥{{ seckill.originalPrice }}</span>
            </div>
          </div>
          <div class="info-grid">
            <div class="info-item">
              <span class="label">秒杀库存</span>
              <span class="value">{{ seckill.seckillStock }} 件</span>
            </div>
            <div class="info-item">
              <span class="label">秒杀时间</span>
              <span class="value">{{ seckill.startTime }} ~ {{ seckill.endTime }}</span>
            </div>
            <div class="info-item">
              <span class="label">剩余时间</span>
              <span class="value countdown">{{ formatTime(seckill.remainSeconds) }}</span>
            </div>
            <div class="info-item">
              <span class="label">商品状态</span>
              <span class="value">{{ getStatusText(seckill.status) }}</span>
            </div>
          </div>
          <div class="action-section">
            <el-input-number v-model="quantity" :min="1" :max="seckill.seckillStock" />
            <el-button type="primary" :loading="buying" @click="handleBuy" :disabled="seckill.remainSeconds <= 0">
              立即秒杀
            </el-button>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getSeckillDetail } from '../api/product'
import { createOrder } from '../api/order'

const route = useRoute()
const loading = ref(false)
const buying = ref(false)
const seckill = ref(null)
const quantity = ref(1)
let timer = null

const formatTime = (seconds) => {
  if (!seconds || seconds <= 0) return '00:00:00'
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

const getStatusText = (status) => {
  const map = { 0: '未开始', 1: '进行中', 2: '已结束' }
  return map[status] || '未知'
}

const loadData = async () => {
  loading.value = true
  try {
    const res = await getSeckillDetail(route.params.id)
    seckill.value = res.data
  } catch (error) {
    ElMessage.error('加载秒杀详情失败')
  } finally {
    loading.value = false
  }
}

const handleBuy = async () => {
  if (!seckill.value || seckill.value.remainSeconds <= 0) {
    ElMessage.warning('秒杀尚未开始或已结束')
    return
  }

  try {
    await ElMessageBox.confirm(`确认购买 ${quantity.value} 件商品？`, '提示')
  } catch {
    return
  }

  buying.value = true
  try {
    const res = await createOrder({
      productId: seckill.value.productId,
      seckillProductId: seckill.value.id,
      quantity: quantity.value
    })
    ElMessage.success('秒杀成功！订单已创建')
  } catch (error) {
    ElMessage.error(error.message || '秒杀失败')
  } finally {
    buying.value = false
  }
}

onMounted(() => {
  loadData()
  timer = setInterval(() => {
    if (seckill.value && seckill.value.remainSeconds > 0) {
      seckill.value.remainSeconds--
    }
  }, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.image-container {
  position: relative;
  background: #f5f5f5;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-container img {
  max-width: 100%;
  max-height: 400px;
}

.seckill-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #f5576c;
  color: #fff;
  padding: 4px 12px;
  font-size: 14px;
  border-radius: 4px;
}

.price-section {
  background: #fff5f5;
  padding: 15px;
  margin: 20px 0;
  border-radius: 4px;
}

.price-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.price-item:last-child {
  margin-bottom: 0;
}

.label {
  color: #666;
}

.seckill-price {
  color: #f5576c;
  font-size: 28px;
  font-weight: bold;
}

.original-price {
  color: #999;
  text-decoration: line-through;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}

.info-item {
  display: flex;
  flex-direction: column;
}

.label {
  color: #999;
  font-size: 12px;
  margin-bottom: 5px;
}

.countdown {
  color: #f5576c;
  font-size: 18px;
  font-weight: bold;
}

.action-section {
  display: flex;
  gap: 20px;
  align-items: center;
}
</style>