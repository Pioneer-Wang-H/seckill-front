<template>
  <div class="products">
    <div class="filter-bar">
      <el-input v-model="keyword" placeholder="搜索商品" style="width: 200px" clearable />
      <el-button type="primary" @click="loadProducts">搜索</el-button>
    </div>

    <el-row :gutter="20" v-loading="loading">
      <el-col :span="6" v-for="item in productList" :key="item.id">
        <el-card :body-style="{ padding: '0px' }" class="product-card" @click="$router.push(`/product/${item.id}`)">
          <div class="product-image">
            <img :src="item.imageUrl || '/placeholder.png'" />
          </div>
          <div class="product-info">
            <h4>{{ item.name }}</h4>
            <p class="description">{{ item.description }}</p>
            <div class="price-row">
              <span class="current-price">¥{{ item.price }}</span>
              <span class="stock">库存 {{ item.stock }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-pagination
      v-if="total > 0"
      v-model:current-page="pageNum"
      v-model:page-size="pageSize"
      :total="total"
      :page-sizes="[8, 16, 24, 32]"
      layout="total, sizes, prev, pager, next"
      @current-change="loadProducts"
      @size-change="loadProducts"
      style="margin-top: 20px; justify-content: center"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getProductList } from '../api/product'

const loading = ref(false)
const productList = ref([])
const keyword = ref('')
const pageNum = ref(1)
const pageSize = ref(8)
const total = ref(0)

const loadProducts = async () => {
  loading.value = true
  try {
    const res = await getProductList({ pageNum: pageNum.value, pageSize: pageSize.value })
    productList.value = res.data || []
    total.value = res.data?.length || 0
  } catch (error) {
    console.error('加载商品失败', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadProducts()
})
</script>

<style scoped>
.filter-bar {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
}

.product-card {
  cursor: pointer;
  margin-bottom: 20px;
}

.product-image {
  height: 180px;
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
  margin-bottom: 5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.description {
  color: #999;
  font-size: 12px;
  margin-bottom: 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.price-row {
  display: flex;
  justify-content: space-between;
}

.current-price {
  color: #409eff;
  font-size: 18px;
  font-weight: bold;
}

.stock {
  color: #666;
  font-size: 12px;
}
</style>