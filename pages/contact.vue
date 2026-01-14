<template>
  <div>
    <h2 class="text-2xl font-light mb-6 text-white tracking-wide">Contact</h2>
    <form class="space-y-6" @submit.prevent>
      <div>
        <label class="block text-xs uppercase tracking-widest text-gray-500 mb-2">Identity</label>
        <input type="text" class="w-full bg-black border border-gray-800 rounded px-4 py-3 text-white focus:outline-none focus:border-white transition-colors" placeholder="Enter your name" />
      </div>
      <div>
        <label class="block text-xs uppercase tracking-widest text-gray-500 mb-2">Transmission</label>
        <textarea rows="4" class="w-full bg-black border border-gray-800 rounded px-4 py-3 text-white focus:outline-none focus:border-white transition-colors" placeholder="Type your message..."></textarea>
      </div>
      <button class="w-full bg-white text-black py-3 rounded font-medium hover:bg-gray-200 transition-colors uppercase tracking-widest text-sm">
        Send Data
      </button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'ContactPage'
}
</script>
