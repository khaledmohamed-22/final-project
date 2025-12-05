<template>
  <div class="sidebar d-flex flex-column flex-shrink-0 p-4 vh-100">
    <a
      href="#"
      class="brand-link d-flex align-items-center mb-4 text-decoration-none"
    >
      <div class="logo-container me-3">
        <img src="your-logo.png" alt="Logo" class="logo-img" />
      </div>
      <span class="brand-title">Miss Chief</span>
    </a>

    <div class="sidebar-divider mb-4"></div>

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
          <span class="link-text">Availability Zone</span>
        </router-link>
      </li>

      <li class="nav-item mb-2">
        <a href="#" class="nav-link custom-link">
          <i class="bi bi-grid icon"></i>
          <span class="link-text">Menu</span>
        </a>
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

      <li class="mt-auto"></li>

      <li class="nav-item mb-2">
        <a href="#" class="nav-link custom-link">
          <i class="bi bi-bell icon"></i>
          <span class="link-text">Notifications</span>
        </a>
      </li>

      <li class="nav-item mb-2">
        <a href="#" class="nav-link custom-link">
          <i class="bi bi-gear icon"></i>
          <span class="link-text">Settings</span>
        </a>
      </li>
    </ul>

    <div class="user-profile mt-3 pt-3 border-top border-secondary">
      <div class="d-flex align-items-center">
        <div class="profile-pic me-2"></div>
        <div class="d-flex flex-column">
          <span class="text-white text-sm fw-bold">Admin User</span>
          <span class="text-muted text-xs">View Profile</span>
        </div>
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
/* Google Font Import (Ideally place this in index.html) */
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap");

/* --- Layout & Base --- */
.sidebar {
  width: 280px;
  background-color: #1e1e2f; /* Deep Dark Blue/Gray */
  color: #a2a5b9;
  font-family: "Inter", sans-serif;
  border-right: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

/* --- Brand Header --- */
.brand-link {
  padding-left: 0.5rem;
}

.logo-container {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  backdrop-filter: blur(4px);
}

.logo-img {
  width: 100%;
  height: auto;
  object-fit: contain;
}

.brand-title {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.5px;
  background: linear-gradient(135deg, #ff7622 0%, #ff7622 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* --- Divider --- */
.sidebar-divider {
  height: 1px;
  background: linear-gradient(
    to right,
    rgba(255, 255, 255, 0.01),
    rgba(255, 255, 255, 0.1),
    rgba(255, 255, 255, 0.01)
  );
}

/* --- Navigation Links --- */
.custom-link {
  display: flex;
  align-items: center;
  padding: 0.8rem 1rem;
  color: #8f95b2;
  font-weight: 500;
  font-size: 0.95rem;
  border-radius: 12px;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  position: relative;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

/* Icons */
.icon {
  font-size: 1.2rem;
  margin-right: 12px;
  transition: transform 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
}

/* Hover State */
.custom-link:hover {
  color: #ffffff;
  background-color: #151521;
  transform: translateX(4px); /* Subtle slide right */
}

.custom-link:hover .icon {
  color: #00f2fe; /* Cyan highlight */
  transform: scale(1.1);
}

/* Active State (Router Link Exact Active) */
.nav-link.active-link,
.router-link-active,
.router-link-exact-active {
  background: linear-gradient(135deg, #ff7622 0%, #ff7622 100%);
  color: #ffffff !important;
  box-shadow: 0 4px 15px rgba(76, 142, 248, 0.4); /* Blue Glow */
  font-weight: 600;
}

.nav-link.active-link .icon,
.router-link-active .icon {
  color: #fff;
}

/* --- Badges & Extras --- */
.badge {
  font-size: 0.75rem;
  padding: 0.35em 0.65em;
  box-shadow: 0 2px 5px rgba(220, 53, 69, 0.4);
}

.profile-pic {
  width: 36px;
  height: 36px;
  background-color: #3b82f6;
  border-radius: 50%;
}
.text-xs {
  font-size: 0.75rem;
}
.text-sm {
  font-size: 0.875rem;
}

/* --- Responsive Adjustments --- */
@media (max-width: 768px) {
  .sidebar {
    width: 80px; /* Collapse on tablets */
    padding: 1rem !important;
  }
  .brand-title,
  .link-text,
  .user-profile span {
    display: none;
  }
  .sidebar-divider {
    margin: 1rem 0;
  }
  .logo-container {
    margin-right: 0;
  }
  .brand-link {
    justify-content: center;
    padding: 0;
  }
  .custom-link {
    justify-content: center;
    padding: 12px 0;
  }
  .icon {
    margin-right: 0;
    font-size: 1.4rem;
  }
  .badge {
    display: none;
  }
}
</style>
