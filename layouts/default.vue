<template>
  <div class="min-h-screen bg-black text-gray-100 font-sans selection:bg-white selection:text-black flex flex-col items-center pt-20">

    <!-- Main Container -->
    <div class="w-full max-w-2xl px-6">

      <!-- Header / Title -->
      <header class="mb-12 text-center">
        <h1 class="text-4xl font-light tracking-widest uppercase border-b border-gray-800 pb-4 mb-2">
          Nexus
        </h1>
        <p class="text-xs text-gray-500 tracking-[0.2em] uppercase">
          Monochrome Interface
        </p>
      </header>

      <!-- Tabs Navigation -->
      <nav class="flex justify-center mb-12">
        <ul class="flex space-x-1 bg-gray-900/50 p-1 rounded-full border border-gray-800 backdrop-blur-sm">
          <li>
            <NuxtLink
              to="/"
              class="px-8 py-2 rounded-full text-sm font-medium transition-all duration-300 block"
              exact-active-class="bg-white text-black shadow-lg shadow-white/10 scale-105"
            >
              Home
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/projects"
              class="px-8 py-2 rounded-full text-sm font-medium transition-all duration-300 block text-gray-400 hover:text-white"
              exact-active-class="bg-white text-black shadow-lg shadow-white/10 scale-105"
            >
              Projects
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/contact"
              class="px-8 py-2 rounded-full text-sm font-medium transition-all duration-300 block text-gray-400 hover:text-white"
              exact-active-class="bg-white text-black shadow-lg shadow-white/10 scale-105"
            >
              Contact
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- Content Area with Transition -->
      <main class="bg-gray-900/30 border border-gray-800 rounded-2xl p-8 min-h-[400px] shadow-2xl relative overflow-hidden">
        <Nuxt />
      </main>

      <footer class="mt-12 text-center text-gray-600 text-xs">
        <p>&copy; 2026 Seakun. All rights reserved.</p>
      </footer>

    </div>
  </div>
</template>

<style>
/* Page Transitions */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.page-enter,
.page-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
