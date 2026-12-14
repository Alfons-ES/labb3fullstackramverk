<template>
  <nav class="navbar">
    <div class="nav-container">
      <h1 class="logo">Böcker</h1>
      <ul class="nav-links">
        <li><router-link to="/">Startsida</router-link></li>
        <li><router-link to="/books">Böcker</router-link></li>
        <li><router-link to="/info">Om</router-link></li>
      </ul>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar'
}
</script>

<style scoped>
.navbar {
  background-color: #333;
  color: white;
  padding: 10px 0;
}

.nav-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.logo {
  font-size: 1.3rem;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 20px;
}

.nav-links a {
  color: white;
}

.nav-links a.router-link-active {
  text-decoration: underline;
}

/* Enkel mobilhantering */
@media (max-width: 600px) {
  .nav-container {
    flex-direction: column;
    gap: 10px;
  }
}
</style>