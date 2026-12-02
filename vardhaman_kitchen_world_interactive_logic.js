/* ==========================================================================
   VARDHAMAN KITCHEN WORLD — Interactive Storefront Script
   Handles:
   1. Mobile navigation drawer toggle
   2. Dynamic product department filtering and live keyword search
   3. Enquiry List state management (localStorage-backed)
   4. Accessible validation and summary generation for the Showroom Enquiry Form
   ========================================================================== */

(function () {
  "use strict";

  /* Verified Kitchenware & Household Product Catalogue */
  const CATALOG_ITEMS = [
    {
      id: "ss-thali-dinner-sets",
      name: "Heavy-Gauge Stainless Steel Dinner Sets & Thalis",
      category: "steel-utensils",
      categoryLabel: "Steel Utensils",
      description:
        "Mirror-finish and matte-finish stainless steel thalis, katoris, tumblers, and serving spoons designed for daily family dining and gifting.",
      specs: "Material: Food-Grade Stainless Steel • Available in Single Pieces & Family Sets"
    },
    {
      id: "ss-topes-patilas",
      name: "Deep Topes, Patilas & Milk Boiling Vessels",
      category: "steel-utensils",
      categoryLabel: "Steel Utensils",
      description:
        "Stackable heavy-bottom steel topes with flat or beaded rims in multiple capacities for everyday boiling, simmering, and storage.",
      specs: "Sizes: 500 ml to 25+ Litres • Gas & Induction Options"
    },
    {
      id: "pressure-cookers-triply",
      name: "Pressure Cookers & Tri-Ply Cookware",
      category: "cookware",
      categoryLabel: "Cookware & Cookers",
      description:
        "Inner-lid and outer-lid stainless steel and aluminium pressure cookers alongside even-heating tri-ply kadhais and frypans.",
      specs: "Capacities: 1.5 L to 12 L • Induction & Gas Compatible"
    },
    {
      id: "tawas-kadhais",
      name: "Dosa Tawas, Roti Tawas & Deep Kadhais",
      category: "cookware",
      categoryLabel: "Cookware & Cookers",
      description:
        "Heavy cast iron, hard-anodised, and stainless steel tawas and kadhais engineered for uniform heat distribution.",
      specs: "Variants: Cast Iron, Tri-Ply Steel & Hard-Anodised"
    },
    {
      id: "steel-dabbas-containers",
      name: "Airtight Steel Dabbas, Masala Boxes & Grain Drums",
      category: "storage",
      categoryLabel: "Storage & Tiffins",
      description:
        "Hygienic stainless steel spice boxes (masala danis), pulse containers, oil cans, and high-capacity rice/flour storage drums.",
      specs: "Features: Rust-Resistant Lids & Stackable Profiles"
    },
    {
      id: "tiffins-insulated-bottles",
      name: "Insulated Tiffin Carriers & Steel Water Bottles",
      category: "storage",
      categoryLabel: "Storage & Tiffins",
      description:
        "Multi-tier lunch boxes, vacuum-insulated flasks, and leak-resistant stainless steel bottles for school, office, and travel.",
      specs: "Options: 2-Tier to 4-Tier Tiffins • Single & Double Wall Bottles"
    },
    {
      id: "brass-copper-puja",
      name: "Brass, Copper & Traditional Puja Essentials",
      category: "traditional",
      categoryLabel: "Brass, Copper & Puja",
      description:
        "Pure copper water kalash, brass diyas, urulis, puja thalis, and traditional cookware crafted for festive and daily rituals.",
      specs: "Metals: Pure Copper, Brass & Bronze Finishes"
    },
    {
      id: "kitchen-tools-prep",
      name: "Kitchen Prep Tools, Strainers & Knives",
      category: "household",
      categoryLabel: "Household Essentials",
      description:
        "Everyday essentials including tea strainers, colanders, graters, peelers, chapati boxes, and stainless steel knife sets.",
      specs: "Use: Daily Prep & Utility Organization"
    },
    {
      id: "household-utility-racks",
      name: "Household Utility Bins, Buckets & Dish Racks",
      category: "household",
      categoryLabel: "Household Essentials",
      description:
        "Sturdy stainless steel dish drainers, pedal bins, utility buckets, and countertop organizers for clean, orderly homes.",
      specs: "Available in Compact & Family Household Sizes"
    }
  ];

  const STORAGE_KEY = "vardhaman_kitchen_world_enquiry_list";
  let enquiryList = loadEnquiryList();
  let activeCategory = "all";
  let searchQuery = "";

  /* DOM References */
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const productGrid = document.getElementById("productGrid");
  const emptyCatalogMsg = document.getElementById("emptyCatalogMsg");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const catalogSearch = document.getElementById("catalogSearch");

  const enquiryCount = document.getElementById("enquiryCount");
  const openEnquiryBtn = document.getElementById("openEnquiryBtn");
  const enquiryDrawer = document.getElementById("enquiryDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const drawerBody = document.getElementById("drawerBody");
  const clearListBtn = document.getElementById("clearListBtn");
  const transferToFormBtn = document.getElementById("transferToFormBtn");

  const enquiryForm = document.getElementById("enquiryForm");
  const enquiryItemsField = document.getElementById("enquiryItems");
  const formFeedback = document.getElementById("formFeedback");

  /* 1. Mobile Navigation */
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 2. Catalogue Rendering & Filtering */
  function renderProducts() {
    if (!productGrid) return;

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filtered = CATALOG_ITEMS.filter(function (item) {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.categoryLabel.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });

    productGrid.innerHTML = "";

    if (filtered.length === 0) {
      emptyCatalogMsg.classList.remove("hidden");
      return;
    }

    emptyCatalogMsg.classList.add("hidden");

    filtered.forEach(function (item) {
      const isAdded = enquiryList.some(function (entry) {
        return entry.id === item.id;
      });

      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div>
          <span class="product-dept">${escapeHtml(item.categoryLabel)}</span>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.description)}</p>
          <div class="product-specs">${escapeHtml(item.specs)}</div>
        </div>
        <button
          type="button"
          class="btn ${isAdded ? "btn-outline" : "btn-secondary"} btn-sm btn-full add-enquiry-btn"
          data-id="${escapeHtml(item.id)}"
        >
          ${isAdded ? "Added to Enquiry List ✓" : "+ Add to Enquiry List"}
        </button>
      `;
      productGrid.appendChild(card);
    });

    productGrid.querySelectorAll(".add-enquiry-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleEnquiryItem(btn.getAttribute("data-id"));
      });
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeCategory = btn.getAttribute("data-category");
      renderProducts();
    });
  });

  if (catalogSearch) {
    catalogSearch.addEventListener("input", function (event) {
      searchQuery = event.target.value;
      renderProducts();
    });
  }

  /* 3. Enquiry List Drawer & Storage */
  function loadEnquiryList() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveEnquiryList() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiryList));
    } catch (e) {
      /* Ignore storage quota issues in restricted browsers */
    }
  }

  function toggleEnquiryItem(itemId) {
    const existingIndex = enquiryList.findIndex(function (entry) {
      return entry.id === itemId;
    });

    if (existingIndex > -1) {
      enquiryList.splice(existingIndex, 1);
    } else {
      const found = CATALOG_ITEMS.find(function (item) {
        return item.id === itemId;
      });
      if (found) {
        enquiryList.push({
          id: found.id,
          name: found.name,
          categoryLabel: found.categoryLabel
        });
      }
    }

    saveEnquiryList();
    updateEnquiryUI();
    renderProducts();
  }

  function updateEnquiryUI() {
    if (enquiryCount) {
      enquiryCount.textContent = String(enquiryList.length);
    }

    if (!drawerBody) return;

    if (enquiryList.length === 0) {
      drawerBody.innerHTML =
        '<p class="drawer-empty">Your enquiry list is currently empty. Add items from the catalogue to build your quote request.</p>';
      return;
    }

    const listEl = document.createElement("ul");
    listEl.className = "drawer-list";

    enquiryList.forEach(function (item) {
      const li = document.createElement("li");
      li.className = "drawer-item";
      li.innerHTML = `
        <div>
          <div class="drawer-item-title">${escapeHtml(item.name)}</div>
          <div class="drawer-item-cat">${escapeHtml(item.categoryLabel)}</div>
        </div>
        <button type="button" class="remove-item-btn" data-remove-id="${escapeHtml(item.id)}">Remove</button>
      `;
      listEl.appendChild(li);
    });

    drawerBody.innerHTML = "";
    drawerBody.appendChild(listEl);

    drawerBody.querySelectorAll(".remove-item-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleEnquiryItem(btn.getAttribute("data-remove-id"));
      });
    });
  }

  function openDrawer() {
    if (!enquiryDrawer) return;
    enquiryDrawer.classList.add("open");
    enquiryDrawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    if (!enquiryDrawer) return;
    enquiryDrawer.classList.remove("open");
    enquiryDrawer.setAttribute("aria-hidden", "true");
  }

  if (openEnquiryBtn) openEnquiryBtn.addEventListener("click", openDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);

  if (clearListBtn) {
    clearListBtn.addEventListener("click", function () {
      enquiryList = [];
      saveEnquiryList();
      updateEnquiryUI();
      renderProducts();
    });
  }

  if (transferToFormBtn) {
    transferToFormBtn.addEventListener("click", function () {
      if (enquiryList.length > 0 && enquiryItemsField) {
        const formatted = enquiryList
          .map(function (item, idx) {
            return idx + 1 + ". " + item.name + " (" + item.categoryLabel + ")";
          })
          .join("\n");
        enquiryItemsField.value = "Selected Catalogue Items:\n" + formatted + "\n\nAdditional Notes: ";
      }
      closeDrawer();
      const targetSection = document.getElementById("enquiry-section");
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  /* 4. Form Validation & Enquiry Summary */
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameInput = document.getElementById("customerName");
      const phoneInput = document.getElementById("customerPhone");
      const orderTypeInput = document.getElementById("orderType");

      const nameError = document.getElementById("nameError");
      const phoneError = document.getElementById("phoneError");
      const itemsError = document.getElementById("itemsError");

      nameError.textContent = "";
      phoneError.textContent = "";
      itemsError.textContent = "";
      formFeedback.classList.add("hidden");

      let isValid = true;
      const nameVal = nameInput.value.trim();
      const phoneVal = phoneInput.value.replace(/\s+/g, "");
      const itemsVal = enquiryItemsField.value.trim();

      if (nameVal.length < 2) {
        nameError.textContent = "Please enter your full name.";
        isValid = false;
      }

      if (!/^[0-9+]{10,13}$/.test(phoneVal)) {
        phoneError.textContent = "Please enter a valid 10-digit mobile number.";
        isValid = false;
      }

      if (itemsVal.length < 5) {
        itemsError.textContent = "Please list the utensils or items you wish to enquire about.";
        isValid = false;
      }

      if (!isValid) return;

      formFeedback.innerHTML =
        "<strong>Enquiry Prepared for VARDHAMAN KITCHEN WORLD:</strong> Thank you, " +
        escapeHtml(nameVal) +
        ". Your <em>" +
        escapeHtml(orderTypeInput.value) +
        "</em> request has been formatted. Please call or visit our Quadri Bagh, Amberpet showroom with your item list for immediate assistance.";
      formFeedback.classList.remove("hidden");
    });
  }

  /* Utility: Prevent XSS in dynamic rendering */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  /* Initialize View */
  renderProducts();
  updateEnquiryUI();
})();