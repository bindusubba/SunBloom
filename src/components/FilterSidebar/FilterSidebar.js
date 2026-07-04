'use client';
import { categories } from '@/data/categories';
import styles from './FilterSidebar.module.css';

export default function FilterSidebar({
  search,
  setSearch,
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  selectedSize,
  setSelectedSize,
  selectedColor,
  setSelectedColor,
  resetFilters,
}) {
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size'];
  const colors = [
    { value: '#FF8C42', label: 'Orange' },
    { value: '#FFD166', label: 'Yellow' },
    { value: '#4ECDC4', label: 'Teal' },
    { value: '#FFFFFF', label: 'White' },
    { value: '#333333', label: 'Black' },
    { value: '#D4A373', label: 'Tan' },
  ];

  return (
    <aside className={styles.sidebar} id="filter-sidebar">
      {/* Search */}
      <div className={styles.section}>
        <h4 className={styles.title}>Search</h4>
        <div className={styles.searchWrapper}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search products..."
            className={styles.searchInput}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            id="sidebar-search"
          />
        </div>
      </div>

      {/* Categories */}
      <div className={styles.section}>
        <h4 className={styles.title}>Category</h4>
        <div className={styles.list}>
          <label className={styles.item}>
            <div className={styles.checkboxContainer}>
              <input
                type="radio"
                name="category"
                checked={selectedCategory === 'all'}
                onChange={() => setSelectedCategory('all')}
                className={styles.checkbox}
              />
              <span>All Categories</span>
            </div>
          </label>
          {categories.map((cat) => (
            <label key={cat.slug} className={styles.item}>
              <div className={styles.checkboxContainer}>
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === cat.slug}
                  onChange={() => setSelectedCategory(cat.slug)}
                  className={styles.checkbox}
                />
                <span>{cat.name}</span>
              </div>
              <span className={styles.count}>{cat.count}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className={styles.section}>
        <h4 className={styles.title}>Price Range</h4>
        <div className={styles.priceRange}>
          <input
            type="range"
            min="0"
            max="5000"
            step="100"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className={styles.slider}
            id="sidebar-price-range"
          />
          <div className={styles.priceLabels}>
            <span>Rs. {priceRange[0]}</span>
            <span>Rs. {priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Sizes */}
      <div className={styles.section}>
        <h4 className={styles.title}>Size</h4>
        <div className={styles.sizes}>
          {sizes.map((size) => (
            <button
              key={size}
              className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeBtnActive : ''}`}
              onClick={() => setSelectedSize(selectedSize === size ? null : size)}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className={styles.section}>
        <h4 className={styles.title}>Color</h4>
        <div className={styles.colors}>
          {colors.map((color) => (
            <button
              key={color.value}
              className={`${styles.colorBtn} ${selectedColor === color.value ? styles.colorBtnActive : ''}`}
              style={{ backgroundColor: color.value }}
              onClick={() => setSelectedColor(selectedColor === color.value ? null : color.value)}
              title={color.label}
              aria-label={`Filter color ${color.label}`}
            />
          ))}
        </div>
      </div>

      {/* Reset Filters */}
      <button className={styles.resetBtn} onClick={resetFilters} id="reset-filters-btn">
        Clear All Filters
      </button>
    </aside>
  );
}
