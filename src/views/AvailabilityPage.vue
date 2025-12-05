<template>
  <div class="availability-admin-container p-4">
    <h2 class="page-title mb-4">Manage Availability Zones</h2>

    <!-- Create / Edit Zone Form -->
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
        </div>

        <div class="col-md-6 mt-4">
          <label class="form-label">Delivery Fee Base</label>
          <input
            type="number"
            v-model="form.delivery_fee_base"
            class="form-control"
            placeholder="Enter base fee"
          />
        </div>

        <div class="col-md-6 mt-4">
          <label class="form-label">Delivery Fee per KM</label>
          <input
            type="number"
            v-model="form.delivery_fee_per_km"
            class="form-control"
            placeholder="Enter fee per km"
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

    <!-- Zones Table -->
    <div class="zones-table card p-4 shadow-sm">
      <h4 class="mb-3">All Availability Zones</h4>
      <table class="table table-bordered text-center align-middle">
        <thead class="table-dark">
          <tr>
            <th>Name</th>
            <th>Governorate</th>
            <th>City</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="zone in zones" :key="zone.id">
            <td>{{ zone.name }}</td>
            <td>{{ zone.governorate }}</td>
            <td>{{ zone.city }}</td>
            <td>
              <span
                class="badge"
                :class="zone.active ? 'bg-success' : 'bg-danger'"
              >
                {{ zone.active ? "Active" : "Inactive" }}
              </span>
            </td>
            <td>
              <button
                class="btn btn-primary btn-sm me-2"
                @click="editZone(zone)"
              >
                Edit
              </button>
              <button
                class="btn btn-warning btn-sm me-2"
                @click="toggleZone(zone)"
              >
                {{ zone.active ? "Deactivate" : "Activate" }}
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
      drawnItems: null,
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
      this.map = L.map("map").setView([30.0444, 31.2357], 12);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
      }).addTo(this.map);
      this.drawnItems = new L.FeatureGroup();
      this.map.addLayer(this.drawnItems);
      const drawControl = new L.Control.Draw({
        edit: { featureGroup: this.drawnItems },
        draw: {
          polygon: true,
          rectangle: false,
          circle: false,
          marker: false,
          polyline: false,
        },
      });
      this.map.addControl(drawControl);
      this.map.on(L.Draw.Event.CREATED, (e) => {
        this.drawnItems.clearLayers();
        this.drawnItems.addLayer(e.layer);
        this.form.polygon = e.layer
          .getLatLngs()[0]
          .map((p) => ({ lat: p.lat, lng: p.lng }));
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
      try {
        if (this.isEditing) {
          await axios.put(
            `https://misschief-developing-2.onrender.com/api/v1/az/${this.form.id}`,
            this.form
          );
        } else {
          await axios.post(
            "https://misschief-developing-2.onrender.com/api/v1/az/",
            this.form
          );
        }
        this.resetForm();
        this.fetchZones();
      } catch (err) {
        console.error(err);
      }
    },
    async toggleZone(zone) {
      try {
        await axios.patch(
          `https://misschief-developing-2.onrender.com/api/v1/az/${zone.id}/toggle`
        );
        this.fetchZones();
      } catch (err) {
        console.error(err);
      }
    },
    async deleteZone(id) {
      try {
        await axios.delete(
          `https://misschief-developing-2.onrender.com/api/v1/az/${id}`
        );
        this.fetchZones();
      } catch (err) {
        console.error(err);
      }
    },
    editZone(zone) {
      this.isEditing = true;
      this.form = { ...zone };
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
    },
  },
  computed: {
    citiesForSelectedGov() {
      return this.cities[this.form.governorate] || [];
    },
  },
};
</script>
