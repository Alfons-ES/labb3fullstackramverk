<template>
  <div class="banner">
    <img 
      src="https://collegeinfogeek.com/wp-content/uploads/2018/11/Essential-Books.jpg" 
      alt="Banner för boksamling"
      class="banner-img"
    >
    <div class="banner-text">
      <h2>{{ title }}</h2>
      <p>{{ subtitle }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Banner',
  props: {
    title: {
      type: String,
      default: 'Välkommen till mina böcker'
    },
    subtitle: {
      type: String,
      default: 'Här samlar jag böcker jag läst och vill läsa'
    }
  }
}
</script>

<style scoped>
.banner {
  position: relative;
  margin-bottom: 20px;
  text-align: center;
}

.banner-img {
  width: 100%;
  max-height: 250px;
  object-fit: cover;
  display: block;
}

.banner-text {
  position: absolute;
  bottom: 20px;
  left: 0;
  right: 0;
  color: white;
  text-shadow: 1px 1px 3px black;
  background-color: rgba(0,0,0,0.4);
  padding: 10px;
}
</style>