// js/store.js

const Store = {
  DB_KEY: 'water_packaging_tracker_db',

  // Get current state from localStorage or load defaults
  getDB() {
    let dbStr = localStorage.getItem(this.DB_KEY);
    if (!dbStr) {
      return this.resetToDefaults();
    }
    try {
      const db = JSON.parse(dbStr);
      // Ensure all root structures exist in case of partial saves or upgrades
      if (!db.costs) db.costs = JSON.parse(JSON.stringify(window.DEFAULT_COSTS || []));
      if (!db.competitors) db.competitors = JSON.parse(JSON.stringify(window.DEFAULT_COMPETITORS || []));
      if (!db.trends) db.trends = JSON.parse(JSON.stringify(window.DEFAULT_RAW_MATERIALS || []));
      if (!db.forecast) db.forecast = JSON.parse(JSON.stringify(window.DEFAULT_FORECAST || {}));
      return db;
    } catch (e) {
      console.error("Failed to parse local storage DB, resetting to defaults", e);
      return this.resetToDefaults();
    }
  },

  // Save the entire database object to local storage
  saveDB(db) {
    localStorage.setItem(this.DB_KEY, JSON.stringify(db));
    // Trigger custom event so other components or active views can refresh if needed
    window.dispatchEvent(new CustomEvent('databaseUpdated', { detail: db }));
  },

  // Reset database back to default initial values
  resetToDefaults() {
    const defaults = {
      costs: JSON.parse(JSON.stringify(window.DEFAULT_COSTS || [])),
      competitors: JSON.parse(JSON.stringify(window.DEFAULT_COMPETITORS || [])),
      trends: JSON.parse(JSON.stringify(window.DEFAULT_RAW_MATERIALS || [])),
      forecast: JSON.parse(JSON.stringify(window.DEFAULT_FORECAST || {}))
    };
    this.saveDB(defaults);
    return defaults;
  },

  // Trigger a download of the current database state as a JSON file
  backup() {
    const db = this.getDB();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(db, null, 2));
    const downloadAnchor = document.createElement('a');
    
    const dateStr = new Date().toISOString().split('T')[0];
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `water_packaging_tracker_backup_${dateStr}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  },

  // Restore database from a uploaded file (returns promise)
  restore(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const db = JSON.parse(event.target.result);
          
          // Basic structural validation
          if (db.costs && db.competitors && db.trends && db.forecast) {
            this.saveDB(db);
            resolve(db);
          } else {
            reject(new Error("Invalid backup file structure. Missing required database sections."));
          }
        } catch (e) {
          reject(new Error("Invalid JSON file. Please upload a valid backup."));
        }
      };
      reader.onerror = () => reject(new Error("File reading error."));
      reader.readAsText(file);
    });
  }
};

window.Store = Store;
