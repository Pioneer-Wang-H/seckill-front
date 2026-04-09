<template>
  <div class="home">
    <el-carousel height="300px" class="banner">
      <el-carousel-item>
        <div class="banner-content banner-1">
          <h2>限时秒杀</h2>
          <p>热门商品超低价格</p>
        </div>
      </el-carousel-item>
      <el-carousel-item>
        <div class="banner-content banner-2">
          <h2>新品上市</h2>
          <p>最新最热商品抢先看</p>
        </div>
      </el-carousel-item>
    </el-carousel>

    <div class="section">
      <h3>秒杀商品</h3>
      <el-row :gutter="20">
        <el-col :span="6" v-for="item in seckillList" :key="item.id">
          <el-card :body-style="{ padding: '0px' }" class="product-card" @click="$router.push(`/seckill/${item.id}`)">
            <div class="product-image">
              <img :src="item.imageUrl || '/placeholder.png'" />
            </div>
            <div class="product-info">
              <h4>{{ item.productName }}</h4>
              <div class="price-row">
                <span class="seckill-price">¥{{ item.seckillPrice }}</span>
                <span class="original-price">¥{{ item.originalPrice }}</span>
              </div>
              <div class="stock-row">
                <span>剩余 {{ item.seckillStock }} 件</span>
                <span class="countdown">倒计时 {{ formatTime(item.remainSeconds) }}</span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <div class="section">
      <h3>热门商品</h3>
      <el-row :gutter="20">
        <el-col :span="6" v-for="item in productList" :key="item.id">
          <el-card :body-style="{ padding: '0px' }" class="product-card" @click="$router.push(`/product/${item.id}`)">
            <div class="product-image">
              <img :src="item.imageUrl || '/placeholder.png'" />
            </div>
            <div class="product-info">
              <h4>{{ item.name }}</h4>
              <div class="price-row">
                <span class="current-price">¥{{ item.price }}</span>
                <span class="stock">库存 {{ item.stock }}</span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { getProductList } from '../api/product'
import { getSeckillList } from '../api/product'

const productList = ref([])
const seckillList = ref([])
let timer = null

const formatTime = (seconds) => {
  if (!seconds) return '00:00:00'
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

const loadData = async () => {
  try {
    const [productsRes, seckillRes] = await Promise.all([
      getProductList({ pageNum: 1, pageSize: 4 }),
      getSeckillList()
    ])
    productList.value = productsRes.data || []
    seckillList.value = seckillRes.data || []
  } catch (error) {
    console.error('加载数据失败', error)
  }
}

onMounted(() => {
  loadData()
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
.banner {
  margin-bottom: 30px;
}

.banner-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #fff;
}

.banner-1 {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.banner-2 {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.section {
  margin-bottom: 40px;
}

.section h3 {
  margin-bottom: 20px;
  font-size: 20px;
  border-left: 4px solid #409eff;
  padding-left: 10px;
}

.product-card {
  cursor: pointer;
  margin-bottom: 20px;
  transition: transform 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
}

.product-image {
  height: 150px;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-image img {
  max-width: 100%;
  max-height: 100%;
}

.product-info {
  padding: 10px;
}

.product-info h4 {
  margin-bottom: 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.price-row {
  margin-bottom: 10px;
}

.seckill-price {
  color: #f5576c;
  font-size: 18px;
  font-weight: bold;
  margin-right: 10px;
}

.original-price {
  color: #999;
  text-decoration: line-through;
  font-size: 12px;
}

.current-price {
  color: #409eff;
  font-size: 18px;
  font-weight: bold;
  margin-right: 10px;
}

.stock {
  color: #666;
  font-size: 12px;
}

.stock-row {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #666;
}

.countdown {
  color: #f5576c;
}
</style>