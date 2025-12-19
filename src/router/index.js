import { createRouter, createWebHashHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import AvailabilityPage from "@/views/AvailabilityPage.vue";
import CategoriesPage from "@/views/CategoriesPage.vue";
import SubcategoriesPage from "@/views/Subcategories page.vue";
import ActivateChiefs from "@/views/Activate Chiefs.vue";
const routes = [
  {
    path: "/availability",
    name: "availability",
    component: AvailabilityPage,
  },
  {
    path: "/Categories",
    name: "Categories",
    component: CategoriesPage,
  },
  {
    path: "/Subcategories",
    name: "Subcategories",
    component: SubcategoriesPage,
  },
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/Activate",
    name: "Activate",
    component: ActivateChiefs,
  },
  {
    path: "/about",
    name: "about",

    component: () =>
      import(/* webpackChunkName: "about" */ "../views/AboutView.vue"),
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
