'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import FilterSidebar from '@/components/FilterSidebar/FilterSidebar';
import ProductGrid from '@/components/ProductGrid/ProductGrid';
import QuickView from '@/components/QuickView/QuickView';
import { products } from '@/data/products';
import styles from './shop.module.css';

function ShopContent() {
  const searchParams = useSearchParams();
  
  // State initialization
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [sortBy, setSortBy] = useState('newest');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Sync with searchParams on mount/change
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');
    const sortParam = searchParams.get('sort');

    if (categoryParam) setSelectedCategory(categoryParam);
    if (searchParam) setSearch(searchParam);
    if (sortParam) setSortBy(sortParam);
  }, [searchParams]);

  // Filtering Logic
  const filteredProducts = products.filter((product) => {
    // Search match
    if (search && !product.name.toLowerCase().includes(search.toLowerCase()) && 
        !product.description.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    // Category match
    if (selectedCategory !== 'all' && product.category !== selectedCategory) {
      return false;
    }
    // Price match
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }
    // Size match
    if (selectedSize && !product.sizes.includes(selectedSize)) {
      return false;
    }
    // Color match
    if (selectedColor && !product.colors.includes(selectedColor)) {
      return false;
    }
    return true;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'popular') return b.reviewCount - a.reviewCount;
    // newest / default
    return b.id - a.id; 
  });

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setPriceRange([0, 5000]);
    setSelectedSize(null);
    setSelectedColor(null);
    setSortBy('newest');
  };

  return (
    <section className="section" id="shop-page">
      <div className="container">
        <h2 className="section-title">Shop Our Collection</h2>
        <p className="section-subtitle">Find your perfect summer outfit with our curated premium clothing collection.</p>

        <div className={styles.shopLayout}>
          {/* Filters Sidebar */}
          <FilterSidebar
            search={search}
            setSearch={setSearch}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            selectedSize={selectedSize}
            setSelectedSize={setSelectedSize}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
            resetFilters={resetFilters}
          />

          {/* Product Listing Area */}
          <div className={styles.mainContent}>
            {/* Top Bar (Results and Sorting) */}
            <div className={styles.topBar}>
              <div className={styles.resultsCount}>
                Showing {sortedProducts.length} of {products.length} products
              </div>
              <select
                className={styles.sortSelect}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                id="shop-sort"
              >
                <option value="newest">Sort by: Newest</option>
                <option value="popular">Sort by: Popularity</option>
                <option value="price-low">Sort by: Price (Low to High)</option>
                <option value="price-high">Sort by: Price (High to Low)</option>
              </select>
            </div>

            {/* Product Grid */}
            {sortedProducts.length > 0 ? (
              <ProductGrid products={sortedProducts} onQuickView={setQuickViewProduct} />
            ) : (
              <div className={styles.noResults}>
                <div className={styles.noResultsIcon}>🔍</div>
                <h3 className={styles.noResultsTitle}>No products found</h3>
                <p className={styles.noResultsText}>
                  We couldn't find any products matching your current search or filter criteria. Try resetting them!
                </p>
                <button className="btn btn-primary" onClick={resetFilters}>
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickView
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </section>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Loading Shop Collection...</div>}>
      <ShopContent />
    </Suspense>
  );
}
