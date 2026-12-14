<template>
  <div>
    <h2>Mina böcker</h2>

    <AddBookForm @add-book="addBook" />

    <BookTable 
      :books="books" 
      @delete-book="deleteBook" 
    />

    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="loading">Laddar böcker...</p>
  </div>
</template>

<script>
import AddBookForm from '../components/AddBookForm.vue'
import BookTable from '../components/BookTable.vue'

export default {
  name: 'BooksView',
  components: {
    AddBookForm, 
    BookTable
  },
  data() { //vue använder för att hålla koll på och uppdatera
    return {
      books: [],
      loading: false,
      error: null,
      apiUrl: 'http://localhost:3000/books'   
    }
  },

  //körs automatiskt när component laddas in
  mounted() {
    this.fetchBooks()
  },
  methods: { //hämta böcker från api 
    async fetchBooks() {
      this.loading = true
      this.error = null
      try {
        const response = await fetch(this.apiUrl)
        if (!response.ok) throw new Error('Kunde inte hämta böcker')
        this.books = await response.json()
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },

    async addBook(newBook) { //lägg till ny bok 
      try {
        const response = await fetch(this.apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(newBook)
        })

        if (!response.ok) {
          const errData = await response.json()
          throw new Error(errData.error || 'Kunde inte lägga till bok')
        }

        // Uppdatera listan
        await this.fetchBooks()
      } catch (err) {
        this.error = err.message
      }
    },

    async deleteBook(id) { //ta bort bok
      if (!confirm('Vill du verkligen radera denna bok?')) return

      try {
        const response = await fetch(`${this.apiUrl}/${id}`, {
          method: 'DELETE'
        })

        if (!response.ok) throw new Error('Kunde inte radera boken')

        // uppdatera listan
        await this.fetchBooks()
      } catch (err) {
        this.error = err.message
      }
    }
  }
}
</script>

<style scoped>
h2 {
  margin-bottom: 15px;
}

.error {
  color: red;
  margin-top: 10px;
}
</style>