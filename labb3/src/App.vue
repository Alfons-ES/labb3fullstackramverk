<template>
  <div id="app">
    <Navbar />
    <main>
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'

export default {
  components: {
    Navbar,
    Footer
  }
}
</script>

<style>
/* Global basic styles */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  line-height: 1.5;
  background-color: #f1f5f4;
  color: #333;
}

main {
  max-width: 1000px;
  margin: 20px auto;
  padding: 0 15px;
  min-height: 60vh;
}

a {
  color: #008bcc;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>