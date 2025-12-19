<template>
  <div class="page-wrapper">
    <div class="admin-container">
      <div
        class="header-section mb-5 d-flex flex-column flex-md-row justify-content-between align-items-center"
      >
        <div>
          <h2 class="page-title">Manage Subcategories</h2>
        </div>
      </div>

      <div class="card modern-card mb-5">
        <div class="card-body p-4">
          <h5 class="card-title mb-4">Add New Subcategory</h5>

          <div class="row g-3 align-items-end">
            <div class="col-md-4">
              <label class="form-label custom-label">Parent Category</label>
              <div class="input-group">
                <span class="input-group-text custom-addon">
                  <i class="bi bi-folder"></i>
                </span>
                <select
                  v-model="form.categoryId"
                  class="form-select modern-input"
                >
                  <option value="" disabled selected>Select Category</option>
                  <option
                    v-for="cat in categories"
                    :key="cat.id"
                    :value="cat.id"
                  >
                    {{ cat.name }}
                  </option>
                </select>
              </div>
            </div>

            <div class="col-md-5">
              <label class="form-label custom-label">Subcategory Name</label>
              <div class="input-group">
                <span class="input-group-text custom-addon">
                  <i class="bi bi-tag-fill"></i>
                </span>
                <input
                  type="text"
                  v-model="form.name"
                  class="form-control modern-input"
                  placeholder="e.g., Spicy Wings, Vegan Options"
                  @keyup.enter="addSubcategory"
                />
              </div>
            </div>

            <div class="col-md-3">
              <button
                class="btn btn-primary modern-btn w-100"
                @click="addSubcategory"
                :disabled="!form.name.trim() || !form.categoryId"
              >
                <i class="bi bi-plus-lg me-2"></i>
                <span>Add Subcategory</span>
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
                  <th scope="col">Parent Category</th>
                  <th scope="col">Subcategory Name</th>
                  <th scope="col" class="text-end pe-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="subcategories.length === 0">
                  <td colspan="4" class="text-center py-5">
                    <div class="empty-state">
                      <i class="bi bi-diagram-3 mb-3 empty-icon"></i>
                      <p class="text-muted mb-0 fw-medium">
                        No subcategories found.
                      </p>
                      <small class="text-muted"
                        >Select a category and add one above.</small
                      >
                    </div>
                  </td>
                </tr>

                <tr v-for="sub in subcategories" :key="sub.id">
                  <td class="ps-4 text-muted fw-medium">#{{ sub.id }}</td>
                  <td>
                    <span class="badge category-badge">
                      {{ getCategoryName(sub.categoryId) }}
                    </span>
                  </td>
                  <td class="fw-bold brand-text-dark">{{ sub.name }}</td>
                  <td class="text-end pe-4">
                    <button
                      class="btn btn-icon delete-btn"
                      @click="deleteSubcategory(sub.id)"
                      title="Delete Subcategory"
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
  name: "SubCategories",
  data() {
    return {
      form: {
        name: "",
        categoryId: "",
      },
      categories: [], // Populate this for the dropdown
      subcategories: [], // List of subcategories
      // UPDATE THESE ENDPOINTS TO MATCH YOUR ACTUAL API ROUTES
      apiCategories:
        "https://misschief-developing-2.onrender.com/api/v1/categories/",
      apiSubcategories:
        "https://misschief-developing-2.onrender.com/api/v1/subcategories/",
    };
  },
  mounted() {
    this.fetchCategories();
    this.fetchSubcategories();
  },
  methods: {
    // 1. Fetch Categories for the Dropdown
    async fetchCategories() {
      try {
        const res = await axios.get(this.apiCategories);
        this.categories = res.data;
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    },

    // 2. Fetch Subcategories for the Table
    async fetchSubcategories() {
      try {
        const res = await axios.get(this.apiSubcategories);
        this.subcategories = res.data;
      } catch (err) {
        console.error("Error fetching subcategories:", err);
      }
    },

    // 3. Add New Subcategory
    async addSubcategory() {
      if (!this.form.name.trim() || !this.form.categoryId) {
        alert("Please select a category and enter a name.");
        return;
      }

      try {
        await axios.post(this.apiSubcategories, {
          name: this.form.name,
          categoryId: this.form.categoryId,
        });

        // Reset and Refresh
        this.form.name = "";
        this.form.categoryId = "";
        this.fetchSubcategories();
      } catch (err) {
        console.error("Error adding subcategory:", err);
        alert("Failed to add subcategory.");
      }
    },

    // 4. Delete Subcategory
    async deleteSubcategory(id) {
      if (!confirm("Are you sure you want to delete this subcategory?")) return;

      try {
        await axios.delete(`${this.apiSubcategories}${id}`);
        this.fetchSubcategories();
      } catch (err) {
        console.error("Error deleting subcategory:", err);
        alert("Failed to delete subcategory.");
      }
    },

    // Helper to find category name by ID for the table display
    getCategoryName(id) {
      const cat = this.categories.find((c) => c.id === id);
      return cat ? cat.name : "Unknown";
    },
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");

/* --- Brand Variables --- */
:root {
  --brand-primary: #da8a21;
  --brand-secondary: #fff7e9;
  --brand-text-dark: #4a3b32;
  --brand-text-light: #8c7b70;
  --brand-bg: #faf8f2;
  --white: #ffffff;
}

/* --- Page Layout --- */
.page-wrapper {
  background-color: #faf8f2;
  min-height: 100vh;
  padding-top: 2rem;
  padding-bottom: 2rem;
  font-family: "Poppins", sans-serif;
  color: #4a3b32;
}

.admin-container {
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
  box-shadow: 0 4px 30px rgba(74, 59, 50, 0.05);
  background: white;
  transition: transform 0.2s ease;
}

.card-title {
  font-weight: 600;
  color: #4a3b32;
  font-size: 1.1rem;
}

/* --- Form & Input Styling --- */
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
  box-shadow: 0 0 0 4px rgba(218, 138, 33, 0.1);
  background-color: #fff;
}

/* Specific fix for Select dropdown */
select.modern-input {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23da8a21' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M2 5l6 6 6-6'/%3e%3c/svg%3e");
}

/* --- Button Styling --- */
.modern-btn {
  background: linear-gradient(135deg, #da8a21 0%, #f0a541 100%);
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
  background-color: #fff7e9;
  color: #da8a21;
  border: none;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.8rem;
  padding: 16px;
  letter-spacing: 0.5px;
}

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
  background-color: #fffbf5;
}

.modern-table td {
  padding: 16px;
  border-bottom: 1px solid #f5f5f5;
  vertical-align: middle;
}

.modern-table tbody tr:last-child td {
  border-bottom: none;
}

/* Category Badge in Table */
.category-badge {
  background-color: rgba(218, 138, 33, 0.1);
  color: #da8a21;
  font-weight: 500;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 0.8rem;
}

/* --- Delete Button --- */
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
}
</style>
