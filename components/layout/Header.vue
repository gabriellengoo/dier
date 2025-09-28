<template>
  <nav :class="['header', { 'header--hidden': hidden }]">
    <div class="header-content">
      <div class="header-left">
        <ul class="categories">
          <li v-for="cat in categories" :key="cat">{{ cat }}</li>
        </ul>
      </div>

      <div class="header-center">
        <img src="/logo2.png" alt="Logo" class="logo" />
      </div>

      <div class="header-right">
        <button class="btn-link">Search</button>
        <button class="btn-link">Contact</button>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  data() {
    return {
      hidden: false,
      lastScrollY: 0,
      categories: ['Men', 'Women', 'Accessories'], // customize your categories here
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      const currentScroll = window.scrollY
      if (currentScroll > this.lastScrollY && currentScroll > 100) {
        this.hidden = true
      } else {
        this.hidden = false
      }
      this.lastScrollY = currentScroll
    },
  },
}
</script>

<style scoped>
.header {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 95vw;
  /* max-width: 1200px; */
  background: #f5f5f5;
  background: transparent;
   border: .05vw solid rgba(48, 48, 48, 0.4);
   /* background-color: #ffffff !important; */
   backdrop-filter: blur(10px);
   -webkit-backdrop-filter: blur(10px);
  border-radius: 16px;
  display: flex;
  justify-content: center;
  box-shadow: 0 4px 12px rgb(0 0 0 / 0.05);
  transition: transform 0.3s ease, opacity 0.3s ease;
  z-index: 9999;
  padding: .3vw 1vw;
}

.header--hidden {
  transform: translateX(-50%) translateY(-120%);
  opacity: 0;
  pointer-events: none;
}

.header-content {
  display: flex;
  align-items: center;
  width: 100%;
  justify-content: space-between;
}

.header-left,
.header-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.categories {
  list-style: none;
  display: flex;
  gap: 20px;
  padding: 0;
  margin: 0;
}

.categories li {
  cursor: pointer;
  font-weight: 400;
  font-size: 1vw;
  color: #333;
  user-select: none;
  transition: color 0.3s;
}
.categories li:hover {
  color: #000;
}

.logo {
  height: 36px;
  width: auto;
  user-select: none;
}

.btn-link {
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 400;
  color: #555;
  font-size: 1vw;
  padding: 6px 12px;
  border-radius: 12px;
  transition: background-color 0.3s, color 0.3s;
}
.btn-link:hover {
  background-color: rgba(0, 0, 0, 0.05);
  color: #000;
}
</style>
