<template>
  <div class="product-detail" v-loading="loading">
    <el-card v-if="product">
      <el-row :gutter="40">
        <el-col :span="10">
          <div class="image-container">
            <img :src="product.imageUrl || '/placeholder.png'" />
          </div>
        </el-col>
        <el-col :span="14">
          <h2>{{ product.name }}</h2>
          <p class="description">{{ product.description }}</p>
          <div class="info-grid">
            <div class="info-item">
              <span class="label">价格</span>
              <span class="value price">¥{{ product.price }}</span>
            </div>
            <div class="info-item">
              <span class="label">库存</span>
              <span class="value">{{ product.stock }} 件</span>
            </div>
            <div class="info-item">
              <span class="label">商品状态</span>
              <span class="value">{{ product.status === 1 ? '上架' : '下架' }}</span>
            </div>
            <div class="info-item">
              <span class="label">创建时间</span>
              <span class="value">{{ product.createTime }}</span>
            </div>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getProductDetail } from '../api/product'

const route = useRoute()
const loading = ref(false)
const product = ref(null)

const loadProduct = async () => {
  loading.value = true
  try {
    const res = await getProductDetail(route.params.id)
    product.value = res.data
  } catch (error) {
    console.error('加载商品详情失败', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadProduct()
})
</script>

<style scoped>
.image-container {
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

.description {
  color: #666;
  margin: 20px 0;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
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

.value {
  font-size: 14px;
}

.price {
  color: #409eff;
  font-size: 24px;
  font-weight: bold;
}
</style>