<template>
  <footer class="footer">
    <p>Labb 3 Fullstack med ramverk</p>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return {
      year: new Date().getFullYear()
    }
  }
}
</script>

<style scoped>
.footer {
  background-color: #333;
  color: #ccc;
  text-align: center;
  padding: 15px;
  margin-top: 40px;
  font-size: 0.9rem;
}
</style>