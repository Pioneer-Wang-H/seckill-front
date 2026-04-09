<template>
  <div class="seckill">
    <h3>秒杀商品</h3>
    <el-row :gutter="20" v-loading="loading">
      <el-col :span="6" v-for="item in seckillList" :key="item.id">
        <el-card :body-style="{ padding: '0px' }" class="seckill-card" @click="$router.push(`/seckill/${item.id}`)">
          <div class="seckill-image">
            <img :src="item.imageUrl || '/placeholder.png'" />
            <div class="seckill-tag">限时秒杀</div>
          </div>
          <div class="seckill-info">
            <h4>{{ item.productName }}</h4>
            <div class="price-info">
              <span class="seckill-price">¥{{ item.seckillPrice }}</span>
              <span class="original-price">¥{{ item.originalPrice }}</span>
            </div>
            <div class="stock-info">
              <span>剩余 {{ item.seckillStock }} 件</span>
              <span class="countdown">倒计时 {{ formatTime(item.remainSeconds) }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-empty v-if="!loading && seckillList.length === 0" description="暂无秒杀活动" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { getSeckillList } from '../api/product'

const loading = ref(false)
const seckillList = ref([])
let timer = null

const formatTime = (seconds) => {
  if (!seconds) return '00:00:00'
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

const loadSeckill = async () => {
  loading.value = true
  try {
    const res = await getSeckillList()
    seckillList.value = res.data || []
  } catch (error) {
    console.error('加载秒杀商品失败', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadSeckill()
  timer = setInterval(() => {
    seckillList.value.forEach(item => {
      if (item.remainSeconds > 0) {
        item.remainSeconds--
      }
    })
  }, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.seckill h3 {
  margin-bottom: 20px;
  font-size: 20px;
  border-left: 4px solid #f5576c;
  padding-left: 10px;
}

.seckill-card {
  cursor: pointer;
  margin-bottom: 20px;
}

.seckill-image {
  position: relative;
  height: 180px;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.seckill-image img {
  max-width: 100%;
  max-height: 100%;
}

.seckill-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #f5576c;
  color: #fff;
  padding: 2px 8px;
  font-size: 12px;
  border-radius: 4px;
}

.seckill-info {
  padding: 10px;
}

.seckill-info h4 {
  margin-bottom: 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.price-info {
  margin-bottom: 10px;
}

.seckill-price {
  color: #f5576c;
  font-size: 20px;
  font-weight: bold;
  margin-right: 10px;
}

.original-price {
  color: #999;
  text-decoration: line-through;
  font-size: 12px;
}

.stock-info {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #666;
}

.countdown {
  color: #f5576c;
}
</style>