<template>
  <div class="form-container">
    <h3>Lägg till en ny bok</h3>
    <form @submit.prevent="submitForm">
      <div class="form-group">
        <label>Titel:</label>
        <input type="text" v-model="form.title" required>
      </div>
      <div class="form-group">
        <label>Författare:</label>
        <input type="text" v-model="form.author" required>
      </div>
      <div class="form-group">
        <label>år:</label>
        <input type="number" v-model.number="form.year" required>
      </div>
      <div class="form-group">
        <label>
          <input type="checkbox" v-model="form.read">
          Har lästs?
        </label>
      </div>
      <button type="submit">Lägg till</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'AddBookForm',
  data() {
    return {
      form: {
        title: '',
        author: '',
        year: null,
        read: false
      }
    }
  },
  methods: {
    submitForm() {
      // Skickar upp data till paremt via emit
      this.$emit('add-book', { ...this.form })

      // Rensa formuläret
      this.form.title = ''
      this.form.author = ''
      this.form.year = null
      this.form.read = false
    }
  }
}
</script>

<style scoped>
.form-container {
  background: white;
  padding: 15px;
  border: 1px solid #ccc;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 10px;
}

label {
  display: block;
  margin-bottom: 3px;
  font-weight: bold;
}

input[type="text"],
input[type="number"] {
  width: 100%;
  padding: 6px;
  border: 1px solid #999;
}

button {
  background-color: #333;
  color: white;
  border: none;
  padding: 8px 15px;
  cursor: pointer;
}

button:hover {
  background-color: #555;
}
</style>