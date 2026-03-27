<script setup>
import { onMounted, ref } from 'vue'
const locationData = ref([]);
const getLocation = async () => {
  try {
    const res = await fetch('https://rickandmortyapi.com/api/location')
    const data = await res.json()
    locationData.value = data.results.map(location => ({
      ...location,
      residentsCount: location.residents.length
    }));
  } catch (error) {
    console.log('Fetch error:', error)
  }
}

onMounted(() => {
  getLocation()
  console.log('test')
})
</script>

<template>
  <div class="main-location px-6 py-8 bg-[#0f172a] text-white min-h-screen">

    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
      <h1 class="text-3xl font-bold">Locations</h1>

      <input
        type="text"
        placeholder="Search location..."
        class="bg-white text-black rounded-lg px-4 py-2 w-full md:w-80 focus:outline-none"
      />
    </div>

    <!-- Grid -->
    <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {{ locationData }}
      <div
        v-for="data in locationData"
        :key="data.id"
        class="bg-[#1e293b] rounded-xl p-5 shadow-md hover:shadow-xl transition duration-300"
      >
        <!-- Title -->
        <h2 class="text-lg font-semibold mb-2">{{ data.name }}</h2>

        <!-- Info -->
        <p class="text-sm text-gray-300">
          <span class="text-gray-400">Type:</span> {{ data.type || 'Unknown' }}
        </p>

        <p class="text-sm text-gray-300">
          <span class="text-gray-400">Dimension:</span> {{ data.dimension }}
        </p>

        <!-- Residents -->
        <div class="mt-4 flex items-center justify-between">
          <span class="text-sm text-gray-400">Residents</span>
          <span class="bg-green-500 text-black text-xs px-3 py-1 rounded-full font-semibold">
            {{ data.residentsCount }}
          </span>
        </div>
      </div>

    </div>

    <!-- Pagination -->
    <div class="flex justify-center mt-10 gap-3">
      <button class="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600">
        Prev
      </button>
      <button class="px-4 py-2 bg-green-400 text-black rounded-lg font-semibold">
        Next
      </button>
    </div>

  </div>
</template>
  
  <style scoped>
  .main-location {
    min-height: 100vh;
  }
  </style>
