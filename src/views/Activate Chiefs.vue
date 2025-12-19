<template>
  <div class="page-wrapper">
    <div class="admin-container">
      <div
        class="header-section mb-5 d-flex flex-column flex-md-row justify-content-between align-items-center"
      >
        <div>
          <h2 class="page-title">Manage Chiefs</h2>
          <p class="page-subtitle">
            Approve new registrations and manage account status.
          </p>
        </div>
      </div>

      <div class="card modern-card mb-4">
        <div class="card-body p-4">
          <div class="row g-3">
            <div class="col-md-8">
              <div class="input-group">
                <span class="input-group-text custom-addon">
                  <i class="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  v-model="searchQuery"
                  class="form-control modern-input"
                  placeholder="Search by name or email..."
                />
              </div>
            </div>
            <div class="col-md-4">
              <div class="input-group">
                <span class="input-group-text custom-addon">
                  <i class="bi bi-filter"></i>
                </span>
                <select v-model="filterStatus" class="form-select modern-input">
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending Approval</option>
                  <option value="active">Active</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>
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
                  <th scope="col" class="ps-4">Chef Profile</th>
                  <th scope="col">Joined Date</th>
                  <th scope="col">Status</th>
                  <th scope="col" class="text-end pe-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="filteredChiefs.length === 0">
                  <td colspan="4" class="text-center py-5">
                    <div class="empty-state">
                      <i class="bi bi-person-x mb-3 empty-icon"></i>
                      <p class="text-muted mb-0 fw-medium">No chiefs found.</p>
                    </div>
                  </td>
                </tr>

                <tr v-for="chief in filteredChiefs" :key="chief.id">
                  <td class="ps-4">
                    <div class="d-flex align-items-center">
                      <div class="avatar-circle me-3">
                        {{ getInitials(chief.name) }}
                      </div>
                      <div class="d-flex flex-column">
                        <span class="fw-bold brand-text-dark">{{
                          chief.name
                        }}</span>
                        <span class="text-muted small">{{ chief.email }}</span>
                      </div>
                    </div>
                  </td>

                  <td class="text-muted fw-medium">
                    {{ formatDate(chief.joinedAt) }}
                  </td>

                  <td>
                    <span
                      :class="['badge-custom', getStatusClass(chief.status)]"
                    >
                      <i :class="getStatusIcon(chief.status)" class="me-1"></i>
                      {{ capitalize(chief.status) }}
                    </span>
                  </td>

                  <td class="text-end pe-4">
                    <button
                      v-if="chief.status === 'pending'"
                      class="btn btn-sm btn-success action-btn me-2"
                      @click="updateStatus(chief.id, 'active')"
                      title="Approve Chief"
                    >
                      <i class="bi bi-check-lg"></i> Approve
                    </button>

                    <button
                      v-if="chief.status === 'active'"
                      class="btn btn-sm btn-warning action-btn me-2"
                      @click="updateStatus(chief.id, 'suspended')"
                      title="Suspend Account"
                    >
                      <i class="bi bi-pause-fill"></i> Suspend
                    </button>

                    <button
                      v-if="chief.status === 'suspended'"
                      class="btn btn-sm btn-outline-success action-btn me-2"
                      @click="updateStatus(chief.id, 'active')"
                      title="Reactivate Account"
                    >
                      <i class="bi bi-arrow-counterclockwise"></i> Reactivate
                    </button>

                    <button
                      class="btn btn-icon delete-btn"
                      @click="deleteChief(chief.id)"
                      title="Delete Account"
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
  name: "ManageChiefs",
  data() {
    return {
      searchQuery: "",
      filterStatus: "all",
      chiefs: [],
      // UPDATE THIS TO YOUR ACTUAL API
      apiEndpoint: "https://misschief-developing-2.onrender.com/api/v1/users/",
    };
  },
  computed: {
    filteredChiefs() {
      return this.chiefs.filter((chief) => {
        const matchesSearch =
          chief.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          chief.email.toLowerCase().includes(this.searchQuery.toLowerCase());

        const matchesStatus =
          this.filterStatus === "all" || chief.status === this.filterStatus;

        return matchesSearch && matchesStatus;
      });
    },
  },
  mounted() {
    this.fetchChiefs();
  },
  methods: {
    async fetchChiefs() {
      // Mock Data for UI demonstration (Replace with actual axios call below)
      /* try {
        const res = await axios.get(this.apiEndpoint + '?role=chief');
        this.chiefs = res.data;
      } catch (err) { ... } 
      */

      // Temporary Mock Data to show you the styling
      this.chiefs = [
        {
          id: 1,
          name: "Gordon R.",
          email: "gordon@kitchen.com",
          status: "active",
          joinedAt: "2024-11-10",
        },
        {
          id: 2,
          name: "Julia C.",
          email: "julia@frenchcooking.com",
          status: "pending",
          joinedAt: "2024-12-09",
        },
        {
          id: 3,
          name: "Guy F.",
          email: "guy@flavortown.com",
          status: "suspended",
          joinedAt: "2024-08-15",
        },
        {
          id: 4,
          name: "Jamie O.",
          email: "jamie@simple.com",
          status: "pending",
          joinedAt: "2024-12-10",
        },
      ];
    },

    async updateStatus(id, newStatus) {
      // Optimistic UI update
      const chief = this.chiefs.find((c) => c.id === id);
      if (chief) chief.status = newStatus;

      try {
        await axios.patch(`${this.apiEndpoint}${id}/status`, {
          status: newStatus,
        });
      } catch (err) {
        console.error("Error updating status:", err);
        alert("Failed to update status");
      }
    },

    async deleteChief(id) {
      if (!confirm("Are you sure you want to permanently delete this user?"))
        return;
      try {
        await axios.delete(`${this.apiEndpoint}${id}`);
        this.chiefs = this.chiefs.filter((c) => c.id !== id);
      } catch (err) {
        console.error("Error deleting user:", err);
      }
    },

    // Helpers
    getInitials(name) {
      return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();
    },
    formatDate(dateStr) {
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    },
    capitalize(s) {
      return s.charAt(0).toUpperCase() + s.slice(1);
    },
    getStatusClass(status) {
      switch (status) {
        case "active":
          return "badge-active";
        case "pending":
          return "badge-pending";
        case "suspended":
          return "badge-suspended";
        default:
          return "badge-secondary";
      }
    },
    getStatusIcon(status) {
      switch (status) {
        case "active":
          return "bi-check-circle-fill";
        case "pending":
          return "bi-clock-fill";
        case "suspended":
          return "bi-slash-circle-fill";
        default:
          return "bi-question-circle";
      }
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
  max-width: 1100px; /* Slightly wider for the user table */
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

/* --- Inputs --- */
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
  background-color: #ffffff;
  color: #4a3b32;
}

.modern-input:focus {
  border-color: #da8a21;
  box-shadow: 0 0 0 4px rgba(218, 138, 33, 0.1);
}

select.modern-input {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23da8a21' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M2 5l6 6 6-6'/%3e%3c/svg%3e");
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

/* --- Profile Avatar --- */
.avatar-circle {
  width: 42px;
  height: 42px;
  background: linear-gradient(135deg, #da8a21 0%, #f0a541 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 1rem;
  box-shadow: 0 3px 10px rgba(218, 138, 33, 0.2);
}

/* --- Status Badges --- */
.badge-custom {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
}

.badge-active {
  background-color: rgba(40, 167, 69, 0.1);
  color: #28a745;
}

.badge-pending {
  background-color: rgba(218, 138, 33, 0.1); /* Brand Orange Light */
  color: #da8a21;
}

.badge-suspended {
  background-color: rgba(220, 53, 69, 0.1);
  color: #dc3545;
}

/* --- Action Buttons --- */
.action-btn {
  font-weight: 600;
  font-size: 0.8rem;
  border-radius: 8px;
  padding: 6px 12px;
  transition: all 0.2s;
}

.delete-btn {
  width: 34px;
  height: 34px;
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

/* --- Responsive --- */
@media (max-width: 768px) {
  .header-section {
    text-align: center;
    gap: 1rem;
  }
}
</style>
