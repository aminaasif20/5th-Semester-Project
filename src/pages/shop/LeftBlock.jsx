import React from 'react'

const LeftBlock = ({
    selectedCategories,
    setSelectedCategories,
    selectedBrands,
    setSelectedBrands,
    selectedColors,
    setSelectedColors,
    priceRange,
    setPriceRange
}) => {
    const categories = ["Decoration", "Furniture", "Home Decor", "Lighting", "TableWare"];
    const brands = ["Floyd", "Laylo", "Reform", "Woodhouse", "Woodline", "TableWare"];
    const colors = ["Black", "White", "Brown", "Grey", "Blue", "Green"];

    const handleCategoryChange = (category) => {
        if (selectedCategories.includes(category)) {
            setSelectedCategories(selectedCategories.filter(c => c !== category));
        } else {
            setSelectedCategories([...selectedCategories, category]);
        }
    };

    const handleBrandChange = (brand) => {
        if (selectedBrands.includes(brand)) {
            setSelectedBrands(selectedBrands.filter(b => b !== brand));
        } else {
            setSelectedBrands([...selectedBrands, brand]);
        }
    };

    const handleColorChange = (color) => {
        if (selectedColors.includes(color)) {
            setSelectedColors(selectedColors.filter(c => c !== color));
        } else {
            setSelectedColors([...selectedColors, color]);
        }
    };

    const handleMinPriceChange = (e) => {
        const value = parseInt(e.target.value);
        setPriceRange([value, priceRange[1]]);
    };

    const handleMaxPriceChange = (e) => {
        const value = parseInt(e.target.value);
        setPriceRange([priceRange[0], value]);
    };

    return (
        <div className="md:flex hidden flex-col pl-8 py-10 w-[350px] border-r">
            
            {/* Categories */}
            <div className="border-b pb-6">
                <h2 className="text-xl font-bold mb-4 mt-6">Categories</h2>
                {categories.map(category => (
                    <label key={category} className="flex items-center mb-2 cursor-pointer hover:text-orange-600 transition-colors">
                        <input 
                            type="checkbox" 
                            checked={selectedCategories.includes(category)}
                            onChange={() => handleCategoryChange(category)} 
                            className="w-4 h-4 accent-orange-600"
                        />
                        <span className="ml-2">{category}</span>
                    </label>
                ))}
            </div>
            
            {/* Price */}
            <div className='border-b border-gray-300 py-8'>
                <h2 className="text-xl font-bold mb-4">Price</h2>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col">
                        <label className="text-sm text-gray-500">Min Price: ${priceRange[0]}</label>
                        <input 
                            type="range"
                            min="0"
                            max="2000"
                            step="10"
                            value={priceRange[0]}
                            onChange={handleMinPriceChange}
                            className="w-64 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-sm text-gray-500">Max Price: ${priceRange[1]}</label>
                        <input 
                            type="range"
                            min="0"
                            max="2000"
                            step="10"
                            value={priceRange[1]}
                            onChange={handleMaxPriceChange}
                            className="w-64 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                        />
                    </div>
                </div>
                <p className='mt-4 text-left font-medium'>
                    Range: <span className='text-orange-600'>${priceRange[0]} - ${priceRange[1]}</span>
                </p>
            </div>

            {/* Colors */}
            <div className='border-b border-gray-300 py-8'>
                <h2 className="text-xl font-bold mb-4">Colors</h2>
                <div className="flex flex-wrap gap-2">
                    {colors.map(color => (
                        <button
                            key={color}
                            onClick={() => handleColorChange(color)}
                            className={`px-3 py-1 rounded-full border text-sm transition-all ${
                                selectedColors.includes(color)
                                    ? 'bg-orange-600 text-white border-orange-600'
                                    : 'bg-white text-gray-700 border-gray-300 hover:border-orange-600'
                            }`}
                        >
                            {color}
                        </button>
                    ))}
                </div>
            </div>

            {/* Brands */}
            <div className='flex flex-col justify-start items-start border-b py-8'>
                <h2 className='text-xl font-bold mb-4'>Brands</h2>
                {brands.map(brand => (
                    <label key={brand} className="flex items-center mb-2 cursor-pointer hover:text-orange-600 transition-colors">
                        <input 
                            type="checkbox"
                            checked={selectedBrands.includes(brand)}
                            onChange={() => handleBrandChange(brand)}
                            className="w-4 h-4 accent-orange-600"
                        />
                        <span className="ml-2 text-gray-600">{brand}</span>
                    </label>
                ))}
            </div>

            {/* Feature Product */}
            <div className="mt-8">
                <p className="text-xl font-bold mb-4">Featured Products</p>
                <div className="flex flex-col space-y-4">
                    <div className="flex items-center gap-4 group cursor-pointer">
                        <div className="w-20 h-20 bg-gray-100 flex justify-center items-center overflow-hidden">
                            <img className="w-16 h-16 object-contain group-hover:scale-110 transition-transform" src="/images/chair.png" alt="chair" />
                        </div>
                        <div>
                            <p className="font-medium group-hover:text-orange-600 transition-colors">Roberta Side Table</p>
                            <span className="text-orange-600 font-bold">$50.0</span>
                        </div>
                    </div>
                    {/* Add more featured products if needed */}
                </div>
            </div>
        </div>
    )
}

export default LeftBlock
