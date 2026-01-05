import React, { useState, useEffect } from "react";
import { useSeller } from "../../context/SellerContext";
import { motion, AnimatePresence } from "framer-motion";
import { RxCross2 } from "react-icons/rx";

// Updated with all categories from image
const CATEGORIES = [
  { value: "Decoration", label: "Decoration" },
  { value: "Furniture", label: "Furniture" },
  { value: "Home Decor", label: "Home Decor" },
  { value: "Lighting", label: "Lighting" },
  { value: "TableWare", label: "TableWare" },
];

// Brands from image - as radio buttons, only one selection allowed
const BRANDS = [
  { value: "Floyd", label: "Floyd" },
  { value: "Laylo", label: "Laylo" },
  { value: "Reform", label: "Reform" },
  { value: "Woodhouse", label: "Woodhouse" },
  { value: "Woodline", label: "Woodline" },
  { value: "TableWare", label: "TableWare" },
];

// Colors from image - as radio buttons, only one selection allowed
const COLORS = [
  { value: "black", label: "Black", colorCode: "#000000" },
  { value: "white", label: "White", colorCode: "#FFFFFF" },
  { value: "brown", label: "Brown", colorCode: "#8B4513" },
  { value: "grey", label: "Grey", colorCode: "#808080" },
  { value: "green", label: "Green", colorCode: "#228B22" },
];

// Price range from image
const MIN_PRICE = 0;
const MAX_PRICE = 2000;

function ProductForm({ product, onClose, onSuccess }) {
  const { addProduct, updateProduct } = useSeller();
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    cost: "",
    category: "", // Changed to single string for radio
    brand: "", // Changed to single string for radio
    description: "",
    size: "",
    color: "", // Changed to single string for radio
    material: "",
    stock: "",
    images: [],
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Price range state
  const [priceRange, setPriceRange] = useState([MIN_PRICE, MAX_PRICE]);

  useEffect(() => {
    if (product) {
      setFormData({
        ...product,
        images: product.images || [],
        category: product.category || "",
        brand: product.brand || "",
        color: product.color || ""
      });
    }
  }, [product]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + formData.images.length > 5) {
      setError("Maximum 5 images allowed");
      return;
    }

    files.forEach(file => {
      if (file.size > 2 * 1024 * 1024) {
        setError("Each image must be less than 2MB");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, reader.result]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  // Handle radio button selections
  const handleRadioChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle price range change
  const handlePriceRangeChange = (e, index) => {
    const newValue = parseInt(e.target.value);
    const newRange = [...priceRange];
    newRange[index] = newValue;
    
    // Ensure min <= max
    if (index === 0 && newValue > priceRange[1]) return;
    if (index === 1 && newValue < priceRange[0]) return;
    
    setPriceRange(newRange);
  };

  const validateForm = () => {
    if (!formData.name || !formData.price || !formData.category || 
        !formData.brand || !formData.description || !formData.stock) {
      setError("Please fill in all required fields");
      return false;
    }

    if (formData.name.length < 3) {
      setError("Product name must be at least 3 characters");
      return false;
    }

    if (formData.images.length === 0) {
      setError("Please upload at least one product image");
      return false;
    }

    const priceNum = parseFloat(formData.price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setError("Price must be a valid positive number");
      return false;
    }
    if (priceNum > 1000000) {
      setError("Price cannot exceed 1,000,000");
      return false;
    }

    const stockNum = Number(formData.stock);
    if (isNaN(stockNum) || stockNum < 0 || !Number.isInteger(stockNum)) {
      setError("Stock must be a valid non-negative whole number");
      return false;
    }

    if (formData.description.length < 20) {
      setError("Description must be at least 20 characters for better quality");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsSubmitting(true);

    if (!validateForm()) {
      setIsSubmitting(false);
      return;
    }

    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      cost: formData.cost ? parseFloat(formData.cost) : 0,
      stock: parseInt(formData.stock),
    };

    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      if (product) {
        updateProduct(product.id, productData);
        setSuccess("Product updated successfully!");
      } else {
        addProduct(productData);
        setSuccess("Product added successfully!");
      }

      setTimeout(() => {
        onSuccess();
        setIsSubmitting(false);
      }, 800);
    } catch (err) {
      setError("An error occurred. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 mt-5 bg-stone-900/40 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ scale: 0.95, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 20, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative w-full max-w-4xl bg-white rounded-none shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[400px] border border-stone-200"
        >
          <div className="hidden md:flex md:w-1/3 bg-stone-50 border-r border-stone-100 flex-col justify-between p-12">
            <div>
              <h2 className="text-4xl font-serif text-stone-900 mb-6 leading-tight">
                {product ? "Refine Your Collection" : "Add to Your Showroom"}
              </h2>
              <div className="w-12 h-1 bg-amber-700 mb-8"></div>
              <p className="text-stone-600 text-sm leading-relaxed mb-12">
                "Design is not just what it looks like and feels like. Design is how it works." 
                <br /><br />
                Create a listing that captures the essence of your furniture pieces.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-stone-400">
                <div className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center">
                  <span className="text-xs font-bold">01</span>
                </div>
                <span className="text-xs uppercase tracking-widest font-semibold">Select Space</span>
              </div>
              <div className="flex items-center gap-4 text-stone-400">
                <div className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center">
                  <span className="text-xs font-bold">02</span>
                </div>
                <span className="text-xs uppercase tracking-widest font-semibold">Details</span>
              </div>
              <div className="flex items-center gap-4 text-stone-400">
                <div className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center">
                  <span className="text-xs font-bold">03</span>
                </div>
                <span className="text-xs uppercase tracking-widest font-semibold">Inventory</span>
              </div>
            </div>
          </div>

          <div className="flex-1 p-8 md:p-12 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-end mb-8 md:absolute md:top-8 md:right-8">
              <button
                onClick={onClose}
                className="p-2 hover:bg-stone-50 rounded-full transition-colors"
              >
                <RxCross2 className="text-stone-400 text-2xl" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-12">
              {/* Categories Section - Radio Button Style */}
              <section>
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-stone-400 mb-6 flex items-center gap-3">
                  <span className="w-8 h-px bg-stone-200"></span>
                  Categories
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {CATEGORIES.map((cat) => (
                    <motion.label
                      key={cat.value}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="relative flex items-center gap-3 p-3 border border-stone-200 cursor-pointer group hover:border-amber-600 transition-all duration-300"
                    >
                      <input
                        type="radio"
                        name="category"
                        value={cat.value}
                        checked={formData.category === cat.value}
                        onChange={() => handleRadioChange('category', cat.value)}
                        className="sr-only"
                      />
                      <div className={`relative w-5 h-5 rounded-full border-2 border-stone-300 group-hover:border-amber-600 transition-all ${formData.category === cat.value ? 'border-amber-700' : ''}`}>
                        {formData.category === cat.value && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute inset-0 m-1 bg-amber-700 rounded-full"
                          />
                        )}
                      </div>
                      <span className={`text-sm font-medium transition-colors ${formData.category === cat.value ? 'text-amber-800' : 'text-stone-700 group-hover:text-stone-900'}`}>
                        {cat.label}
                      </span>
                    </motion.label>
                  ))}
                </div>
              </section>

              
              {/* Colors Section - Radio Button Style */}
              <section>
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-stone-400 mb-6 flex items-center gap-3">
                  <span className="w-8 h-px bg-stone-200"></span>
                  Colors
                </h3>
                <div className="grid grid-cols-5 gap-3">
                  {COLORS.map((color) => (
                    <motion.label
                      key={color.value}
                      whileHover={{ scale: 1.05, rotateY: 10 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative aspect-square cursor-pointer group"
                      style={{ perspective: "1000px" }}
                    >
                      <input
                        type="checkbox"
                        name="color"
                        value={color.value}
                        checked={formData.color === color.value}
                        onChange={() => handleRadioChange('color', color.value)}
                        className="sr-only"
                      />
                      <div
                        className={`relative w-full h-full border-2 transition-all duration-300 transform group-hover:shadow-lg ${formData.color === color.value ? 'border-amber-700 scale-105 shadow-lg ring-2 ring-amber-500/30' : 'border-stone-200'}`}
                        style={{ backgroundColor: color.colorCode }}
                      >
                        {/* 3D effect */}
                        <motion.div
                          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity"
                          style={{
                            background: `linear-gradient(135deg, transparent 30%, rgba(0,0,0,0.3) 100%)`,
                            transformStyle: "preserve-3d"
                          }}
                          animate={{
                            rotateX: formData.color === color.value ? 10 : 0,
                            rotateY: formData.color === color.value ? 10 : 0,
                          }}
                        />
                        
                        {/* Radio indicator */}
                        {formData.color === color.value && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-amber-700 rounded-full flex items-center justify-center"
                            style={{ transformStyle: "preserve-3d" }}
                          >
                            <motion.svg
                              initial={{ rotateY: 0 }}
                              animate={{ rotateY: 360 }}
                              transition={{ duration: 0.6 }}
                              className="w-3 h-3 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                            </motion.svg>
                          </motion.div>
                        )}
                      </div>
                      <span className={`absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-[10px] uppercase tracking-widest font-bold whitespace-nowrap ${formData.color === color.value ? 'text-amber-700' : 'text-stone-500'}`}>
                        {color.label}
                      </span>
                    </motion.label>
                  ))}
                </div>
              </section>

              {/* Brands Section - Radio Button Style */}
              <section>
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-stone-400 mb-6 flex items-center gap-3">
                  <span className="w-8 h-px bg-stone-200"></span>
                  Brands
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {BRANDS.map((brand) => (
                    <motion.label
                      key={brand.value}
                      whileHover={{ 
                        scale: 1.02,
                        x: 5,
                        transition: { type: "spring", stiffness: 300 }
                      }}
                      className={`relative flex items-center gap-3 p-4 border cursor-pointer group transition-all duration-300 ${formData.brand === brand.value ? 'border-amber-600 bg-amber-50' : 'border-stone-200 hover:border-amber-600 hover:bg-stone-50'}`}
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      <input
                        type="radio"
                        name="brand"
                        value={brand.value}
                        checked={formData.brand === brand.value}
                        onChange={() => handleRadioChange('brand', brand.value)}
                        className="sr-only"
                      />
                      <motion.div
                        animate={{
                          rotateY: formData.brand === brand.value ? 360 : 0,
                        }}
                        transition={{ duration: 0.6 }}
                        className={`relative w-5 h-5 rounded-full border-2 transition-all ${formData.brand === brand.value ? 'border-amber-700' : 'border-stone-300 group-hover:border-amber-600'}`}
                      >
                        {formData.brand === brand.value && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute inset-0 m-1 bg-amber-700 rounded-full"
                          />
                        )}
                      </motion.div>
                      <span className={`text-sm font-medium transition-colors ${formData.brand === brand.value ? 'text-amber-800' : 'text-stone-700 group-hover:text-stone-900'}`}>
                        {brand.label}
                      </span>
                    </motion.label>
                  ))}
                </div>
              </section>

              {/* Product Details Section */}
              <section className="space-y-8">
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-stone-600 mb-6 flex items-center gap-3">
                  <span className="w-8 h-px bg-stone-200"></span>
                  Product Details
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  <div className="space-y-2 group">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 transition-colors group-focus-within:text-amber-700">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., Mid-Century Walnut Lounge Chair"
                      className="w-full px-0 py-3 bg-transparent border-b border-stone-200 focus:outline-none focus:border-amber-700 text-stone-900 placeholder-stone-600 transition-all"
                    />
                  </div>

                  <div className="space-y-2 group">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-500 transition-colors group-focus-within:text-amber-700">
                      Collection/Brand *
                    </label>
                    <input
                      type="text"
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      placeholder="e.g., Artisan Woods"
                      className="w-full px-0 py-3 bg-transparent border-b border-stone-200 focus:outline-none focus:border-amber-700 text-stone-900 placeholder-stone-300 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2 group">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-stone-500 transition-colors group-focus-within:text-amber-700">
                    Product Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Describe the craftsmanship, material, and aesthetic..."
                    className="w-full px-0 py-3 bg-transparent border-b border-stone-200 focus:outline-none focus:border-amber-700 text-stone-900 placeholder-stone-300 transition-all resize-none"
                  />
                </div>
              </section>

              {/* Commercials Section */}
              <section className="space-y-8">
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-stone-400 mb-6 flex items-center gap-3">
                  <span className="w-8 h-px bg-stone-200"></span>
                  Commercials
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-2 group">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-500">
                      Retail Price ($) *
                    </label>
                    <div className="flex items-center gap-2 border-b border-stone-200 group-focus-within:border-amber-700 transition-all">
                      <span className="text-stone-400 font-serif">$</span>
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        className="w-full py-3 bg-transparent focus:outline-none text-stone-900"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 group">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-500">
                      Cost Price
                    </label>
                    <div className="flex items-center gap-2 border-b border-stone-200 group-focus-within:border-amber-700 transition-all">
                      <span className="text-stone-400 font-serif">$</span>
                      <input
                        type="number"
                        name="cost"
                        value={formData.cost}
                        onChange={handleChange}
                        className="w-full py-3 bg-transparent focus:outline-none text-stone-900"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 group">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-500">
                      Showroom Stock *
                    </label>
                    <input
                      type="number"
                      name="stock"
                      value={formData.stock}
                      onChange={handleChange}
                      className="w-full py-3 bg-transparent border-b border-stone-200 focus:outline-none focus:border-amber-700 text-stone-900"
                    />
                  </div>
                </div>
              </section>

              {/* Specifications Section */}
              <section className="space-y-8">
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-stone-400 mb-6 flex items-center gap-3">
                  <span className="w-8 h-px bg-stone-200"></span>
                  Specifications
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-500">Dimensions</label>
                    <input
                      type="text"
                      name="size"
                      value={formData.size}
                      onChange={handleChange}
                      placeholder="e.g., 80x90x110 cm"
                      className="w-full py-3 bg-transparent border-b border-stone-200 focus:outline-none focus:border-amber-700 text-stone-900 text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-500">Finish/Color</label>
                    <input
                      type="text"
                      name="color"
                      value={formData.color}
                      onChange={handleChange}
                      placeholder="e.g., Matte Oak"
                      className="w-full py-3 bg-transparent border-b border-stone-200 focus:outline-none focus:border-amber-700 text-stone-900 text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-500">Material</label>
                    <input
                      type="text"
                      name="material"
                      value={formData.material}
                      onChange={handleChange}
                      placeholder="e.g., Solid Walnut"
                      className="w-full py-3 bg-transparent border-b border-stone-200 focus:outline-none focus:border-amber-700 text-stone-900 text-sm"
                    />
                  </div>
                </div>
              </section>

              {/* Gallery Section */}
              <section className="space-y-8">
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-stone-400 mb-6 flex items-center gap-3">
                  <span className="w-8 h-px bg-stone-200"></span>
                  Gallery
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  {formData.images.map((img, index) => (
                    <motion.div 
                      key={index} 
                      whileHover={{ scale: 1.05, rotateY: 5 }}
                      className="relative group aspect-square bg-stone-50 border border-stone-100 overflow-hidden"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      <img src={img} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 p-1.5 bg-white/90 text-stone-900 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <RxCross2 size={12} />
                      </button>
                    </motion.div>
                  ))}
                  
                  {formData.images.length < 5 && (
                    <motion.label 
                      whileHover={{ scale: 1.05 }}
                      className="aspect-square border-2 border-dashed border-stone-200 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-amber-700 hover:bg-stone-50 transition-all group"
                    >
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <span className="text-2xl text-stone-300 group-hover:text-amber-700">+</span>
                      <span className="text-[8px] uppercase tracking-widest font-bold text-stone-400 group-hover:text-amber-700">
                        Upload
                      </span>
                    </motion.label>
                  )}
                </div>
                <p className="text-[9px] text-stone-400 italic">
                  * Upload up to 5 high-quality images. First image will be your primary display.
                </p>
              </section>

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 bg-red-50 text-red-700 text-xs uppercase tracking-widest font-bold"
                  >
                    {error}
                  </motion.div>
                )}
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 bg-stone-900 text-white text-xs uppercase tracking-widest font-bold flex items-center justify-between"
                  >
                    <span>{success}</span>
                    <span className="animate-pulse">●</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-12 flex flex-col sm:flex-row gap-4">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex-1 bg-stone-900 text-white py-5 text-xs uppercase tracking-[0.3em] font-bold hover:bg-amber-800 transition-all duration-500 disabled:opacity-50 flex items-center justify-center gap-3`}
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Processing...</span>
                  ) : (
                    <>
                      {product ? "Update Masterpiece" : "Add to Collection"}
                      <span className="text-lg">→</span>
                    </>
                  )}
                </motion.button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-12 py-5 border border-stone-200 text-stone-400 text-xs uppercase tracking-[0.3em] font-bold hover:text-stone-900 hover:border-stone-900 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default ProductForm;