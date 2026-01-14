<template>
  <div>
    <h2 class="text-2xl font-light mb-6 text-white tracking-wide">Welcome</h2>
    <div class="space-y-4 text-gray-400 font-light leading-relaxed">
      <p>
        This is the <span class="text-white font-normal">Home</span> tab.
        The interface is designed with a strict monochrome palette to emphasize structure and typography.
      </p>
      <p>
        Navigate through the tabs above to explore different sections. The content updates dynamically while maintaining the application state.
      </p>
      <div class="mt-8 pt-8 border-t border-gray-800 flex items-center space-x-4">
        <div class="h-1 w-12 bg-white rounded-full"></div>
        <span class="text-xs uppercase tracking-widest">System Ready</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'IndexPage'
}
</script>
