<template>
  <div class="availability-admin-container p-4">
    <h2 class="page-title mb-4">Manage Availability Zones</h2>

    <div class="zone-form card p-4 mb-5 shadow-sm">
      <h4 class="mb-3">{{ isEditing ? "Edit Zone" : "Create New Zone" }}</h4>

      <div class="row g-3">
        <div class="col-md-4">
          <label class="form-label">Zone Name</label>
          <input type="text" v-model="form.name" class="form-control" />
        </div>

        <div class="col-md-4">
          <label class="form-label">Governorate</label>
          <select v-model="form.governorate" class="form-select">
            <option disabled value="">Select governorate</option>
            <option v-for="g in governorates" :key="g">{{ g }}</option>
          </select>
        </div>

        <div class="col-md-4">
          <label class="form-label">City</label>
          <select v-model="form.city" class="form-select">
            <option disabled value="">Select city</option>
            <option v-for="c in citiesForSelectedGov" :key="c">{{ c }}</option>
          </select>
        </div>

        <div class="col-12 mt-4">
          <label class="form-label fw-bold">Draw Polygon on Map</label>
          <div id="map" class="map-container"></div>
          <small class="text-muted">
            Use the polygon icon on the left toolbar to draw a shape.
          </small>
        </div>

        <div class="col-md-6 mt-4">
          <label class="form-label">Delivery Fee Base</label>
          <input
            type="number"
            v-model="form.delivery_fee_base"
            class="form-control"
          />
        </div>

        <div class="col-md-6 mt-4">
          <label class="form-label">Delivery Fee per KM</label>
          <input
            type="number"
            v-model="form.delivery_fee_per_km"
            class="form-control"
          />
        </div>
      </div>

      <div class="mt-4 d-flex gap-3">
        <button class="btn btn-success" @click="saveZone">
          {{ isEditing ? "Save Changes" : "Create Zone" }}
        </button>
        <button class="btn btn-secondary" v-if="isEditing" @click="cancelEdit">
          Cancel
        </button>
      </div>
    </div>

    <div class="zones-table card p-4 shadow-sm">
      <table class="table table-bordered text-center align-middle">
        <thead class="table-dark">
          <tr>
            <th>Name</th>
            <th>Governorate</th>
            <th>City</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="zone in zones" :key="zone.id">
            <td>{{ zone.name }}</td>
            <td>{{ zone.governorate }}</td>
            <td>{{ zone.city }}</td>
            <td>
              <button
                class="btn btn-primary btn-sm me-2"
                @click="editZone(zone)"
              >
                Edit
              </button>
              <button
                class="btn btn-danger btn-sm me-2"
                @click="deleteZone(zone.id)"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw";
import "leaflet-draw/dist/leaflet.draw.css";

// Fix for missing marker icons in Leaflet with Webpack/Vue
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export default {
  data() {
    return {
      isEditing: false,
      form: {
        id: null,
        name: "",
        governorate: "",
        city: "",
        polygon: [],
        delivery_fee_base: 0,
        delivery_fee_per_km: 0,
      },
      map: null,
      drawnItems: null, // Stores the shapes drawn on the map
      zones: [],
      governorates: ["Cairo", "Giza", "Alexandria"],
      cities: {
        Cairo: ["Nasr City", "Heliopolis", "Maadi"],
        Giza: ["Dokki", "Haram"],
        Alexandria: ["Smouha", "Gleem"],
      },
    };
  },
  mounted() {
    this.initMap();
    this.fetchZones();
  },
  methods: {
    initMap() {
      // 1️⃣ Create Map
      this.map = L.map("map").setView([30.0444, 31.2357], 12);

      // 2️⃣ Add Tile Layer (OpenStreetMap)
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap",
      }).addTo(this.map);

      // 3️⃣ Create FeatureGroup to store drawn items
      this.drawnItems = new L.FeatureGroup();
      this.map.addLayer(this.drawnItems);

      // 4️⃣ Add Draw Controls (only Polygon)
      const drawControl = new L.Control.Draw({
        edit: {
          featureGroup: this.drawnItems,
        },
        draw: {
          polygon: {
            allowIntersection: false,
            showArea: true,
            shapeOptions: {
              color: "#3388ff",
            },
          },
          rectangle: false,
          circle: false,
          marker: false,
          polyline: false,
          circlemarker: false,
        },
      });
      this.map.addControl(drawControl);

      // 5️⃣ Handle "Created" Event (User finishes drawing)
      this.map.on(L.Draw.Event.CREATED, (e) => {
        const layer = e.layer;
        const latLngsArray = layer.getLatLngs();

        if (latLngsArray && latLngsArray[0] && latLngsArray[0].length > 0) {
          // Clear existing shapes so we only have one polygon at a time
          this.drawnItems.clearLayers();

          // Add layer to map
          this.drawnItems.addLayer(layer);

          // Extract coordinates
          this.form.polygon = latLngsArray[0].map((p) => ({
            lat: p.lat,
            lng: p.lng,
          }));

          console.log("Polygon Captured:", this.form.polygon);
        } else {
          alert("Invalid polygon. Please draw a valid shape on the map.");
        }
      });

      // 6️⃣ Handle "Edited" Event
      this.map.on(L.Draw.Event.EDITED, (e) => {
        const layers = e.layers;
        layers.eachLayer((layer) => {
          const latLngsArray = layer.getLatLngs();
          if (latLngsArray && latLngsArray[0] && latLngsArray[0].length > 0) {
            this.form.polygon = latLngsArray[0].map((p) => ({
              lat: p.lat,
              lng: p.lng,
            }));
            console.log("Polygon Edited:", this.form.polygon);
          } else {
            alert("Edited polygon is invalid. Please redraw.");
          }
        });
      });
    },

    async fetchZones() {
      try {
        const res = await axios.get(
          "https://misschief-developing-2.onrender.com/api/v1/az/"
        );
        this.zones = res.data;
      } catch (err) {
        console.error(err);
      }
    },

    async saveZone() {
      if (!this.form.polygon || this.form.polygon.length < 3) {
        alert("Please draw a valid polygon on the map.");
        return;
      }

      try {
        const url = "https://misschief-developing-2.onrender.com/api/v1/az/";
        if (this.isEditing) {
          await axios.put(`${url}${this.form.id}`, this.form);
        } else {
          await axios.post(url, this.form);
        }

        this.resetForm();
        this.fetchZones();
      } catch (err) {
        console.error(err);
      }
    },

    editZone(zone) {
      this.isEditing = true;
      this.form = { ...zone };

      // Clear current map drawings
      this.drawnItems.clearLayers();

      // If polygon exists and valid, draw it on Leaflet map
      if (Array.isArray(zone.polygon) && zone.polygon.length > 0) {
        try {
          const polygonLayer = L.polygon(zone.polygon, { color: "#3388ff" });
          this.drawnItems.addLayer(polygonLayer);

          // Zoom map to the polygon
          this.map.fitBounds(polygonLayer.getBounds());
        } catch (err) {
          console.warn("Failed to draw polygon on map:", err);
        }
      }
    },

    cancelEdit() {
      this.resetForm();
    },

    resetForm() {
      this.isEditing = false;
      this.form = {
        id: null,
        name: "",
        governorate: "",
        city: "",
        polygon: [],
        delivery_fee_base: 0,
        delivery_fee_per_km: 0,
      };
      // Clear map
      if (this.drawnItems) {
        this.drawnItems.clearLayers();
      }
    },

    async deleteZone(id) {
      if (!confirm("Are you sure you want to delete this zone?")) return;

      try {
        await axios.delete(
          `https://misschief-developing-2.onrender.com/api/v1/az/${id}`
        );
        this.fetchZones();
      } catch (err) {
        console.error(err);
      }
    },
  },
  computed: {
    citiesForSelectedGov() {
      return this.cities[this.form.governorate] || [];
    },
  },
};
</script>
<style scoped>
/* --- 1. FONTS & VARIABLES --- */
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");
:deep(.leaflet-container) {
  height: 100%;
}

:root {
  --brand-primary: #da8a21; /* Golden Orange */
  --brand-secondary: #fff7e9; /* Creamy Beige */
  --brand-text-dark: #4a3b32; /* Deep Espresso Brown */
  --brand-text-light: #8c7b70; /* Warm Gray */
  --brand-success: #28a745;
  --brand-danger: #dc3545;
}

/* --- 2. GLOBAL CONTAINER & TEXT --- */
/* Apply this class to your main wrapper if possible, or use ::v-deep */
.page-container,
.container-fluid,
.main-content {
  background-color: #ece9dd; /* Light Beige Page Background */
  font-family: "Poppins", sans-serif;
  color: #4a3b32;
  min-height: 100vh;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  color: #4a3b32;
  font-weight: 700;
  letter-spacing: -0.5px;
}

p,
span,
div {
  color: #4a3b32;
}

.text-muted {
  color: #8c7b70 !important;
}

/* --- 3. CARDS & CONTAINERS --- */
.card,
.content-box,
.bg-white {
  background: #ffffff;
  border: none;
  border-radius: 20px;
  box-shadow: 0 4px 30px rgba(74, 59, 50, 0.05); /* Warm soft shadow */
  margin-bottom: 1.5rem;
}

.card-header {
  background-color: transparent;
  border-bottom: 1px solid rgba(218, 138, 33, 0.1);
  padding: 1.5rem;
}
.map-container {
  height: 400px; /* or any height you like */
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  margin-top: 10px;
}

/* --- 4. BUTTONS --- */

.btn,
button[type="submit"] {
  background: linear-gradient(135deg, #da8a21 0%, #f0a541 100%);
  border: none;
  color: white;
  font-weight: 600;
  border-radius: 12px;
  padding: 0.6rem 1.2rem;
  box-shadow: 0 4px 15px rgba(218, 138, 33, 0.3);
  transition: all 0.3s ease;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(218, 138, 33, 0.4);
}

.btn-secondary,
.btn-cancel,
.btn-outline {
  background: white;
  border: 1px solid #e0e0e0;
  color: #8c7b70;
  border-radius: 12px;
  font-weight: 500;
}

.btn-secondary:hover {
  border-color: #da8a21;
  color: #da8a21;
  background-color: #fff7e9;
}

/* --- 5. FORMS & INPUTS --- */
input.form-control,
select.form-select,
textarea {
  background-color: #fcfcfc;
  border: 1px solid #f0f0f0;
  border-radius: 12px;
  padding: 0.7rem 1rem;
  color: #4a3b32;
  transition: all 0.3s ease;
}

input.form-control:focus,
select.form-select:focus {
  background-color: #fff;
  border-color: #da8a21;
  box-shadow: 0 0 0 4px rgba(218, 138, 33, 0.1);
  outline: none;
}

/* --- 6. TABLES --- */
table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
}

thead th {
  background-color: #fff7e9; /* Light Cream Header */
  color: #da8a21;
  font-weight: 600;
  border: none;
  padding: 1rem;
  text-transform: uppercase;
  font-size: 0.85rem;
  letter-spacing: 0.5px;
}

thead th:first-child {
  border-top-left-radius: 12px;
  border-bottom-left-radius: 12px;
}
thead th:last-child {
  border-top-right-radius: 12px;
  border-bottom-right-radius: 12px;
}

tbody tr {
  transition: background-color 0.2s ease;
  border-bottom: 1px solid #f9f9f9;
}

tbody tr:hover {
  background-color: #fffbf5; /* Warm Hover Effect */
}

td {
  padding: 1rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.03);
  vertical-align: middle;
}
</style>
