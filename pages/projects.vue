<template>
  <div>
    <h2 class="text-2xl font-light mb-6 text-white tracking-wide">Projects</h2>
    <div class="grid gap-6">
      <div v-for="i in 3" :key="i" class="group relative p-4 border border-gray-800 rounded-lg hover:bg-gray-800/50 transition duration-300 cursor-pointer">
        <div class="flex justify-between items-start mb-2">
          <h3 class="text-lg text-white font-light group-hover:underline decoration-1 underline-offset-4">Module 0{{ i }}</h3>
          <span class="text-xs border border-gray-700 px-2 py-0.5 rounded text-gray-500">Active</span>
        </div>
        <p class="text-sm text-gray-400">
          Encrypted data stream processing unit. Optimized for low-latency transmission in monochrome environments.
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProjectsPage'
}
</script>
