/**
 * farmer-products.js
 * Loads farmer-added products from localStorage and renders them
 * on customer-facing product pages (vegetables, fruits, leafygreens).
 * 
 * Usage: Include this script AFTER cart.js and tamil-dictionary.js
 *        and set window.CURRENT_CATEGORY before loading, e.g.:
 *        <script>window.CURRENT_CATEGORY = 'vegetables';</script>
 */

document.addEventListener('DOMContentLoaded', () => {
  const category = window.CURRENT_CATEGORY || 'vegetables';
  const products = JSON.parse(localStorage.getItem('farmer_products')) || [];

  // Filter by current page category
  const filtered = products.filter(p => p.category === category);

  if (filtered.length === 0) return; // nothing to show

  const grid = document.getElementById('productGrid');
  if (!grid) return;

  // ── Create farmer products section header ──
  const sectionDiv = document.createElement('div');
  sectionDiv.className = 'farmer-products-section';
  sectionDiv.innerHTML = `
    <div class="farmer-section-header">
      <h2>👨‍🌾 Products from Local Farmers</h2>
      <span class="badge-count">${filtered.length} item${filtered.length > 1 ? 's' : ''}</span>
    </div>
  `;

  // ── Create a grid for farmer products ──
  const farmerGrid = document.createElement('div');
  farmerGrid.className = 'product-grid';
  farmerGrid.style.padding = '0';

  // Emoji map for categories
  const categoryEmoji = {
    'vegetables': '🥬',
    'fruits': '🍎',
    'leafygreens': '🌿'
  };

  filtered.forEach((prod, index) => {
    // Get bilingual names
    const tamilName = prod.nameTamil || prod.name || 'Unknown';
    let englishName = prod.nameEnglish || prod.name || 'Unknown';

    // Try dictionary if english name matches tamil
    if (typeof getBilingualName === 'function' && tamilName) {
      const bilingual = getBilingualName(tamilName);
      if (bilingual.english && bilingual.english !== tamilName) {
        englishName = bilingual.english;
      }
    }

    const prodId = prod.id || ('farmer_' + index + '_' + Date.now());
    const emoji = categoryEmoji[prod.category] || '🌱';
    const farmerName = prod.farmer || 'Local Farmer';
    const price = prod.price || '0';
    const stock = prod.stock || '0';
    const desc = prod.description || '';

    const card = document.createElement('div');
    card.className = 'product-card animate-fade-in';
    card.style.animationDelay = (index * 0.1) + 's';

    const imageHtml = prod.imageUrl 
      ? `<img src="${prod.imageUrl}" alt="${englishName}" class="product-img" style="object-fit:cover; width:100%; height:200px; border-radius:15px 15px 0 0;">`
      : `<div class="product-img-placeholder">${emoji}</div>`;

    card.innerHTML = `
      ${imageHtml}
      <div class="product-info">
        <div class="product-name-bilingual">
          <span class="name-english">${englishName}</span>
          <span class="name-tamil">${tamilName}</span>
        </div>
        <div class="farmer-badge">👨‍🌾 ${farmerName}</div>
        <div class="price">₹${price} / kg</div>
        <div class="stock">In Stock: ${stock} kg</div>
        ${desc ? `<div class="benefits">${desc}</div>` : ''}
        <div class="card-actions">
          <div class="qty-control">
            <button onclick="changeQty('${prodId}', -1)">-</button>
            <input type="number" id="qty-${prodId}" value="1" min="1">
            <button onclick="changeQty('${prodId}', 1)">+</button>
          </div>
          <button class="btn btn-primary add-btn" id="btn-${prodId}" 
                  onclick="addToCart('${prodId}', '${englishName.replace(/'/g, "\\'")} (${tamilName.replace(/'/g, "\\'")})', ${price}, '${emoji}')">
            Add to Cart
          </button>
        </div>
      </div>
    `;

    farmerGrid.appendChild(card);
  });

  sectionDiv.appendChild(farmerGrid);

  // Insert after the main product grid
  grid.parentNode.insertBefore(sectionDiv, grid.nextSibling);
});
