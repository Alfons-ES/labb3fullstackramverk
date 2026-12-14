<template>
  <div>
    <Banner 
      title="Välkommen till mina böcker"
      subtitle="Här samlar jag böcker jag har läst och vill läsa"
    />

    <section class="intro">
      <h2>Om mitt fritidsintresse</h2>
      <p>
        Ett av mina fritidsintressen är att läsa bock, särskillt på vinterhalvåret. Här samlas därför böcker. Man kan lägga till nya och ta bort dom.
      </p>
      <p>
        Gå till sidan <router-link to="/books">Böcker</router-link> för att
        se listan.
      </p>
    </section>
  </div>
</template>

<script>
import Banner from '../components/Banner.vue'

export default {
  name: 'HomeView',
  components: {
    Banner
  }
}
</script>

<style scoped>
.intro {
  background: white;
  padding: 20px;
  border: 1px solid #ccc;
}

.intro h2 {
  margin-bottom: 10px;
  color: black;
}

.intro p {
  margin-bottom: 10px;
}
</style>