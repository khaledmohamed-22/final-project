<template>
  <div class="sidebar d-flex flex-column flex-shrink-0 p-4 vh-100">
    <a
      href="#"
      class="brand-link d-flex align-items-center mb-4 text-decoration-none"
    >
      <div class="logo-container me-3">
        <img
          src="../assets/photo_2025-12-10_12-11-53.jpg"
          alt="Miss Chef Logo"
          class="logo-img"
        />
      </div>
      <span class="brand-title">Miss Chef</span>
    </a>

    <ul class="nav flex-column mb-auto scroll-area">
      <li class="nav-item mb-2">
        <router-link to="/" class="nav-link custom-link">
          <i class="bi bi-speedometer2 icon"></i>
          <span class="link-text">Dashboard</span>
        </router-link>
      </li>

      <li class="nav-item mb-2">
        <router-link to="/availability" class="nav-link custom-link">
          <i class="bi bi-calendar-check icon"></i>
          <span class="link-text">Availability</span>
        </router-link>
      </li>

      <li class="nav-item mb-2">
        <router-link to="/Categories" class="nav-link custom-link">
          <i class="bi bi-tags icon"></i>
          <span class="link-text">Categories</span>
        </router-link>
      </li>

      <li class="nav-item mb-2">
        <router-link to="/Subcategories" class="nav-link custom-link">
          <i class="bi bi-tags icon"></i>
          <span class="link-text">Subcategories</span>
        </router-link>
      </li>
      <li class="nav-item mb-2">
        <router-link to="/Activate" class="nav-link custom-link">
          <i class="bi bi-tags icon"></i>
          <span class="link-text">ActivateChiefs</span>
        </router-link>
      </li>
      <li class="nav-item mb-2">
        <a href="#" class="nav-link custom-link">
          <i class="bi bi-bag icon"></i>
          <span class="link-text">Orders</span>
        </a>
      </li>

      <li class="nav-item mb-2">
        <a href="#" class="nav-link custom-link">
          <i class="bi bi-box-seam icon"></i>
          <span class="link-text">Inventory</span>
        </a>
      </li>

      <li class="nav-item mb-2">
        <a href="#" class="nav-link custom-link">
          <i class="bi bi-people icon"></i>
          <span class="link-text">Customers</span>
        </a>
      </li>

      <li class="nav-item mb-2">
        <a href="#" class="nav-link custom-link">
          <i class="bi bi-truck icon"></i>
          <span class="link-text">Delivery</span>
        </a>
      </li>
    </ul>

    <ul class="nav flex-column mt-3">
      <li class="nav-item mb-2">
        <a href="#" class="nav-link custom-link">
          <i class="bi bi-bell icon"></i>
          <span class="link-text">Alerts</span>
        </a>
      </li>
      <li class="nav-item mb-2">
        <a href="#" class="nav-link custom-link">
          <i class="bi bi-gear icon"></i>
          <span class="link-text">Settings</span>
        </a>
      </li>
    </ul>

    <div class="user-profile mt-3">
      <div class="d-flex align-items-center p-2 profile-card">
        <div class="profile-pic me-2">
          <span>A</span>
        </div>
        <div class="d-flex flex-column profile-info">
          <span class="user-name">Admin User</span>
          <span class="user-role">Manager</span>
        </div>
        <i
          class="bi bi-three-dots-vertical ms-auto text-muted options-icon"
        ></i>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "SideBar",
};
</script>

<style scoped>
/* Import Poppins for a modern, friendly, yet premium feel */
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");

/* --- Brand Variables --- */
:root {
  --brand-primary: #da8a21; /* Golden Orange */
  --brand-secondary: #fff7e9; /* Creamy Beige */
  --brand-text-dark: #4a3b32; /* Deep Espresso Brown */
  --brand-text-light: #8c7b70; /* Warm Gray */
  --brand-hover: rgba(218, 138, 33, 0.12); /* Soft Orange Overlay */
  --white: #ffffff;
}

/* --- Layout & Base --- */
.sidebar {
  width: 280px;
  background-color: #fff7e9; /* Creamy Beige Background */
  color: #4a3b32;
  font-family: "Poppins", sans-serif;
  border-right: 1px solid rgba(218, 138, 33, 0.15); /* Subtle Orange Border */
  box-shadow: 4px 0 30px rgba(74, 59, 50, 0.05); /* Warm, soft shadow */
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1000;
}

/* --- Brand Header --- */
.brand-link {
  padding-left: 0.2rem;
  transition: transform 0.2s ease;
}

.brand-link:hover {
  transform: translateY(-1px);
}

.logo-container {
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(218, 138, 33, 0.15);
}

.logo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
}

.brand-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: #da8a21; /* Solid brand color */
  letter-spacing: -0.5px;
}

/* --- Navigation Links --- */
.custom-link {
  display: flex;
  align-items: center;
  padding: 0.85rem 1rem;
  color: #8c7b70; /* Warm Gray */
  font-weight: 500;
  font-size: 0.95rem;
  border-radius: 14px;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  margin-bottom: 0.4rem;
  position: relative;
}

/* Icons */
.icon {
  font-size: 1.25rem;
  margin-right: 14px;
  color: #da8a21; /* Brand color icons by default */
  transition: transform 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  opacity: 0.8;
}

/* Hover State */
.custom-link:hover {
  color: #4a3b32; /* Darker brown on hover */
  background-color: rgba(218, 138, 33, 0.1); /* Soft orange tint */
  transform: translateX(4px);
}

.custom-link:hover .icon {
  transform: scale(1.1);
  opacity: 1;
}

/* Active State */
.nav-link.active-link,
.router-link-active,
.router-link-exact-active {
  background: linear-gradient(
    135deg,
    #da8a21 0%,
    #f0a541 100%
  ); /* Golden Gradient */
  color: #ffffff !important;
  box-shadow: 0 8px 20px rgba(218, 138, 33, 0.3); /* Orange Glow */
  font-weight: 600;
}

.nav-link.active-link .icon,
.router-link-active .icon {
  color: #ffffff;
  opacity: 1;
}

/* --- Badges --- */
.badge {
  font-size: 0.7rem;
  background-color: #e74c3c !important; /* Tomato red for notifications */
  box-shadow: 0 2px 6px rgba(231, 76, 60, 0.3);
}

/* --- User Profile Section --- */
.user-profile {
  margin-top: auto;
  border-top: 1px solid rgba(74, 59, 50, 0.08);
  padding-top: 1rem;
}

.profile-card {
  border-radius: 14px;
  transition: background 0.3s ease;
  cursor: pointer;
}

.profile-card:hover {
  background-color: #ffffff;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.profile-pic {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #4a3b32 0%, #6d584b 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 600;
  font-size: 1.1rem;
}

.user-name {
  font-size: 0.9rem;
  font-weight: 600;
  color: #4a3b32;
  line-height: 1.2;
}

.user-role {
  font-size: 0.75rem;
  color: #8c7b70;
}

.options-icon {
  font-size: 1.2rem;
  opacity: 0.5;
}

/* --- Scroll Area --- */

/* --- Responsive Adjustments (Tablet/Mobile) --- */
@media (max-width: 992px) {
  .sidebar {
    width: 88px;
    padding: 1.5rem 1rem !important;
  }

  .brand-title,
  .link-text,
  .profile-info,
  .options-icon,
  .badge {
    display: none;
  }

  .logo-container {
    margin-right: 0;
    width: 50px;
    height: 50px;
  }

  .brand-link {
    justify-content: center;
    padding: 0;
  }

  .sidebar-divider {
    margin: 1.5rem 0;
  }

  .custom-link {
    justify-content: center;
    padding: 14px 0;
  }

  .icon {
    margin-right: 0;
    font-size: 1.5rem;
  }

  .user-profile {
    display: flex;
    justify-content: center;
    border-top: none;
  }
}
</style>
