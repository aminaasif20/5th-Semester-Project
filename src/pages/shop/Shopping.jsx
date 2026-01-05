 import React, { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import LeftBlock from "./LeftBlock";
import RightBlock from "./RightBlock";
import { useSeller } from "../../context/SellerContext";

const Shopping = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const { getAllProducts } = useSeller();

  const allProducts = useMemo(() => getAllProducts(), [getAllProducts]);

  // Filtering Logic
  const filteredProducts = allProducts.filter((product) => {
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    const brandMatch =
      selectedBrands.length === 0 ||
      selectedBrands.includes(product.brand);

    const colorMatch =
      selectedColors.length === 0 ||
      selectedColors.includes(product.color);

    const priceMatch =
      product.price >= priceRange[0] && product.price <= priceRange[1];

    const searchMatch =
      !searchQuery ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    return categoryMatch && brandMatch && colorMatch && priceMatch && searchMatch;
  });

  return (
    <section className='w-[100%] overflow-hidden h-[100%] mt-24'>
      {/* Banner Image Section (Added from your second code) */}
      <div className='w-full justify-center items-center flex'>
        <div className='relative w-full object-center'>
          <img
            className='w-full h-72 object-cover'
            src="/images/shopHome2.png" 
            alt="Shop Banner" 
          />
        </div>
        <h1 className='absolute bold text-5xl libertinus-mono-regular'>Shop</h1>
        <h4 className='absolute mt-32'>HOME / <span className='text-amber-800'>Shop</span></h4>
      </div>

      {/* Product Content Section */}
      <div className="flex flex-col md:flex-row mb-10">
        <LeftBlock
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          selectedBrands={selectedBrands}
          setSelectedBrands={setSelectedBrands}
          selectedColors={selectedColors}
          setSelectedColors={setSelectedColors}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
        />

        <div className="flex-1">
          <RightBlock products={filteredProducts} />
        </div>
      </div>
    </section>
  );
};

export default Shopping;