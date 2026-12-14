<template>
  <div>
    <table class="book-table">
      <thead>
        <tr>
          <th>Titel</th>
          <th>Författare</th>
          <th>År</th>
          <th>Läst</th>
          <th>Åtgärd</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="book in books" :key="book._id">
          <td>{{ book.title }}</td>
          <td>{{ book.author }}</td>
          <td>{{ book.year }}</td>
          <td>{{ book.read ? 'Ja' : 'Nej' }}</td>
          <td>
            <button @click="deleteBook(book._id)" class="delete-btn">
              Radera
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-if="books.length === 0">Inga böcker hittades.</p>
  </div>
</template>

<script>
export default {
  name: 'BookTable',
  props: {
    books: {
      type: Array,
      required: true
    }
  },
  methods: {
    deleteBook(id) {
      // Skickar id till parent
      this.$emit('delete-book', id)
    }
  }
}
</script>

<style scoped>
.book-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  margin-bottom: 15px;
}

.book-table th,
.book-table td {
  border: 1px solid #ccc;
  padding: 8px;
  text-align: left;
}

.book-table th {
  background-color: #eee;
}

.delete-btn {
  background-color: #c00;
  color: white;
  border: none;
  padding: 4px 8px;
  cursor: pointer;
  font-size: 0.85rem;
}

.delete-btn:hover {
  background-color: #a00;
}

/* Enkel responsivitet */
@media (max-width: 600px) {
  .book-table {
    font-size: 0.9rem;
  }
}
</style>