<template>
  <div class="page-wrapper">
    <div class="categories-admin-container">
      <div
        class="header-section mb-5 d-flex flex-column flex-md-row justify-content-between align-items-center"
      >
        <div>
          <h2 class="page-title">Manage Food Categories</h2>
        </div>
      </div>

      <div class="card modern-card mb-5">
        <div class="card-body p-4">
          <h5 class="card-title mb-4">Add New Category</h5>

          <div class="row g-3 align-items-end">
            <div class="col-md-9">
              <label class="form-label custom-label">Category Name</label>
              <div class="input-group">
                <span class="input-group-text custom-addon">
                  <i class="bi bi-tag"></i>
                </span>
                <input
                  type="text"
                  v-model="form.name"
                  class="form-control modern-input"
                  placeholder="e.g., Appetizers, Desserts, Main Course"
                  @keyup.enter="addCategory"
                />
              </div>
            </div>

            <div class="col-md-3">
              <button
                class="btn btn-primary modern-btn w-100"
                @click="addCategory"
                :disabled="!form.name.trim()"
              >
                <i class="bi bi-plus-lg me-2"></i>
                <span>Add Category</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="card modern-card">
        <div class="card-body p-0">
          <div class="table-responsive">
            <table class="table modern-table mb-0 align-middle">
              <thead>
                <tr>
                  <th scope="col" class="ps-4">ID</th>
                  <th scope="col">Category Name</th>
                  <th scope="col" class="text-end pe-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="categories.length === 0">
                  <td colspan="3" class="text-center py-5">
                    <div class="empty-state">
                      <i class="bi bi-inbox mb-3 empty-icon"></i>
                      <p class="text-muted mb-0 fw-medium">
                        No categories found.
                      </p>
                      <small class="text-muted"
                        >Add a new one above to get started.</small
                      >
                    </div>
                  </td>
                </tr>

                <tr v-for="category in categories" :key="category.id">
                  <td class="ps-4 text-muted fw-medium">#{{ category.id }}</td>
                  <td class="fw-bold brand-text-dark">{{ category.name }}</td>
                  <td class="text-end pe-4">
                    <button
                      class="btn btn-icon delete-btn"
                      @click="deleteCategory(category.id)"
                      title="Delete Category"
                    >
                      <i class="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      form: {
        name: "",
      },
      categories: [],
      apiEndpoint:
        "https://misschief-developing-2.onrender.com/api/v1/categories/",
    };
  },
  mounted() {
    this.fetchCategories();
  },
  methods: {
    async fetchCategories() {
      try {
        const res = await axios.get(this.apiEndpoint);
        this.categories = res.data;
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    },

    async addCategory() {
      if (!this.form.name.trim()) {
        alert("Please enter a category name.");
        return;
      }

      try {
        await axios.post(this.apiEndpoint, { name: this.form.name });
        this.form.name = ""; // Reset input
        this.fetchCategories(); // Refresh list
      } catch (err) {
        console.error("Error adding category:", err);
        alert("Failed to add category.");
      }
    },

    async deleteCategory(id) {
      if (!confirm("Are you sure you want to delete this category?")) return;

      try {
        await axios.delete(`${this.apiEndpoint}${id}`);
        this.fetchCategories(); // Refresh list
      } catch (err) {
        console.error("Error deleting category:", err);
        alert("Failed to delete category.");
      }
    },
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");

/* --- Brand Variables --- */
:root {
  --brand-primary: #da8a21; /* Golden Orange */
  --brand-secondary: #fff7e9; /* Creamy Beige */
  --brand-text-dark: #4a3b32; /* Deep Espresso Brown */
  --brand-text-light: #8c7b70; /* Warm Gray */
  --brand-bg: #faf8f2; /* Light Page Background */
  --white: #ffffff;
}

/* --- Page Layout & Typography --- */
.page-wrapper {
  background-color: #faf8f2; /* Matches Availability Zone */
  min-height: 100vh;
  padding-top: 2rem;
  padding-bottom: 2rem;
  font-family: "Poppins", sans-serif;
  color: #4a3b32;
}

.categories-admin-container {
  max-width: 950px;
  margin: 0 auto;
  padding: 0 15px;
}

.page-title {
  font-weight: 700;
  color: #4a3b32;
  margin-bottom: 0.2rem;
  letter-spacing: -0.5px;
}

.page-subtitle {
  color: #8c7b70;
  font-size: 0.95rem;
  margin-bottom: 0;
}

.brand-text-dark {
  color: #4a3b32;
}

/* --- Card Styling --- */
.modern-card {
  border: none;
  border-radius: 20px;
  box-shadow: 0 4px 30px rgba(74, 59, 50, 0.05); /* Warm, soft shadow */
  background: white;
  transition: transform 0.2s ease;
}

.card-title {
  font-weight: 600;
  color: #4a3b32;
  font-size: 1.1rem;
}

/* --- Form Styling --- */
.custom-label {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #8c7b70;
  margin-bottom: 8px;
}

.input-group {
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
  border-radius: 12px;
}

.custom-addon {
  background-color: #fff;
  border: 1px solid #f0f0f0;
  border-right: none;
  border-top-left-radius: 12px;
  border-bottom-left-radius: 12px;
  color: #da8a21;
}

.modern-input {
  border: 1px solid #f0f0f0;
  border-left: none;
  border-top-right-radius: 12px;
  border-bottom-right-radius: 12px;
  padding: 12px 16px;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  background-color: #ffffff;
  color: #4a3b32;
}

.modern-input:focus {
  border-color: #da8a21;
  box-shadow: 0 0 0 4px rgba(218, 138, 33, 0.1); /* Orange focus glow */
  background-color: #fff;
}

/* --- Button Styling --- */
.modern-btn {
  background: linear-gradient(
    135deg,
    #da8a21 0%,
    #f0a541 100%
  ); /* Brand Gradient */
  border: none;
  border-radius: 12px;
  padding: 12px;
  font-weight: 600;
  letter-spacing: 0.3px;
  box-shadow: 0 4px 15px rgba(218, 138, 33, 0.3);
  transition: all 0.3s ease;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modern-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(218, 138, 33, 0.4);
}

.modern-btn:disabled {
  background: #e0e0e0;
  color: #999;
  box-shadow: none;
  cursor: not-allowed;
}

/* --- Table Styling --- */
.modern-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
}

.modern-table thead th {
  background-color: #fff7e9; /* Cream Header */
  color: #da8a21; /* Brand Color Text */
  border: none;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.8rem;
  padding: 16px;
  letter-spacing: 0.5px;
}

/* Header rounding */
.modern-table thead th:first-child {
  border-top-left-radius: 12px;
}
.modern-table thead th:last-child {
  border-top-right-radius: 12px;
}

.modern-table tbody tr {
  transition: background-color 0.2s ease;
  border-bottom: 1px solid #f9f9f9;
}

.modern-table tbody tr:hover {
  background-color: #fffbf5; /* Soft orange tint on hover */
}

.modern-table td {
  padding: 16px;
  border-bottom: 1px solid #f5f5f5;
  vertical-align: middle;
}

.modern-table tbody tr:last-child td {
  border-bottom: none;
}

/* --- Delete Button (Icon Style) --- */
.delete-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #8c7b70;
  background: rgba(0, 0, 0, 0.02);
  border: none;
  transition: all 0.2s;
}

.delete-btn:hover {
  background-color: #fff0f1;
  color: #dc3545;
  transform: scale(1.05);
}

/* --- Empty State --- */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.empty-icon {
  font-size: 2.5rem;
  color: #da8a21;
  opacity: 0.3;
}

/* --- Responsive Adjustments --- */
@media (max-width: 768px) {
  .header-section {
    text-align: center;
    gap: 1rem;
  }

  .modern-btn {
    margin-top: 10px;
  }

  .modern-card {
    border-radius: 16px;
  }
}
</style>
