<template>
  <div class="app-layout">
    <SideBar />

    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script>
import SideBar from "./components/SideBar.vue";

export default {
  components: {
    SideBar,
  },
};
</script>

<style scoped>
/* Reset body margins to prevent white edges */
body {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  background-color: #151521; /* Match your dark theme background */
}

.app-layout {
  display: flex;
  height: 100vh;
  width: 100vw; /* Full viewport width */
  overflow: hidden; /* Stop the whole page from scrolling */
}

/* 2. Style the Main Content area */
.main-content {
  flex: 1; /* Take up all remaining width next to sidebar */
  overflow-y: auto; /* Allow ONLY this area to scroll vertically */
  position: relative; /* Ensure it handles z-index correctly */
}
</style>
