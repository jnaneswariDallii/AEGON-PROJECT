
import { useMemo, useState } from "react";
import "./App.css";
import Cart from "./pages/Cart";
import Login from "./pages/Login";

const categories = [
  "All",
  "Vegetables",
  "Fruits",
  "Dairy",
  "Bakery",
  "Groceries",
  "Snacks",
  "Beverages",
  "Frozen Foods",
  "Personal Care",
];

const products = [
  // Vegetables
  { id: 1, name: "Baby Spinach", price: 60, image: "/Assets/products/baby-spinach-250g.jpg", category: "Vegetables" },
  { id: 2, name: "Vine Tomatoes", price: 80, image: "/Assets/products/vine-tomatoes-500g.jpg", category: "Vegetables" },
  { id: 3, name: "Broccoli Florets", price: 100, image: "/Assets/products/broccoli-florets-300g.jpg", category: "Vegetables" },
  { id: 4, name: "Carrots", price: 50, image: "/Assets/products/carrots-500g.jpg", category: "Vegetables" },
  { id: 5, name: "Bell Peppers", price: 90, image: "/Assets/products/bell-peppers-3-pk.jpg", category: "Vegetables" },
  { id: 6, name: "Red Onions", price: 45, image: "/Assets/products/red-onions-1kg.jpg", category: "Vegetables" },
  { id: 7, name: "Baby Potatoes", price: 55, image: "/Assets/products/baby-potatoes-1kg.jpg", category: "Vegetables" },

  // Fruits
  { id: 8, name: "Fresh Red Apples", price: 150, image: "/Assets/products/fresh-red-apples-1kg.jpg", category: "Fruits" },
  { id: 9, name: "Seedless Grapes", price: 110, image: "/Assets/products/seedless-grapes-500g.jpg", category: "Fruits" },
  { id: 10, name: "Organic Avocados", price: 180, image: "/Assets/products/organic-avocados-4-pk.jpg", category: "Fruits" },
  { id: 11, name: "Farm Bananas", price: 60, image: "/Assets/products/farm-bananas-dozen.jpg", category: "Fruits" },
  { id: 12, name: "Alphonso Mangoes", price: 200, image: "/Assets/products/alphonso-mangoes-1kg.jpg", category: "Fruits" },
  { id: 13, name: "Kiwi Fruit", price: 120, image: "/Assets/products/kiwi-fruit-4-pk.jpg", category: "Fruits" },
  { id: 14, name: "Mixed Berries", price: 160, image: "/Assets/products/mixed-berries-400g.jpg", category: "Fruits" },
  { id: 15, name: "Sweet Oranges", price: 80, image: "/Assets/products/sweet-oranges-1kg.jpg", category: "Fruits" },

  // Dairy
  { id: 16, name: "Butter", price: 55, image: "/Assets/products/butter-100g.jpg", category: "Dairy" },
  { id: 17, name: "Cheese Slices", price: 120, image: "/Assets/products/cheese-slices-10-pk.jpg", category: "Dairy" },
  { id: 18, name: "Farm Eggs", price: 90, image: "/Assets/products/farm-eggs-12-pk.jpg", category: "Dairy" },
  { id: 19, name: "Fresh Cream", price: 65, image: "/Assets/products/fresh-cream-200ml.jpg", category: "Dairy" },
  { id: 20, name: "Greek Yogurt", price: 100, image: "/Assets/products/greek-yogurt-400g.jpg", category: "Dairy" },
  { id: 21, name: "Paneer", price: 95, image: "/Assets/products/paneer-200g.jpg", category: "Dairy" },
  { id: 22, name: "Toned Milk", price: 65, image: "/Assets/products/toned-milk-1l.jpg", category: "Dairy" },

  // Bakery
  { id: 23, name: "Brown Buns", price: 45, image: "/Assets/products/brown-buns-6-pk.jpg", category: "Bakery" },
  { id: 24, name: "Chocolate Muffins", price: 90, image: "/Assets/products/chocolate-muffins-4-pk.jpg", category: "Bakery" },
  { id: 25, name: "Garlic Breadsticks", price: 70, image: "/Assets/products/garlic-breadsticks.jpg", category: "Bakery" },
  { id: 26, name: "Multigrain Bread", price: 55, image: "/Assets/products/multigrain-bread.jpg", category: "Bakery" },
  { id: 27, name: "Sourdough Loaf", price: 120, image: "/Assets/products/sourdough-loaf.jpg", category: "Bakery" },
  { id: 28, name: "Whole Wheat Bread", price: 50, image: "/Assets/products/whole-wheat-bread.jpg", category: "Bakery" },

  // Groceries
  { id: 29, name: "Assorted Spices Combo", price: 150, image: "/Assets/products/assorted-spices-combo.jpg", category: "Groceries" },
  { id: 30, name: "Basmati Rice", price: 350, image: "/Assets/products/basmati-rice-5kg.jpg", category: "Groceries" },
  { id: 31, name: "Cooking Oil", price: 140, image: "/Assets/products/cooking-oil-1l.jpg", category: "Groceries" },
  { id: 32, name: "Iodised Salt", price: 25, image: "/Assets/products/iodised-salt-1kg.jpg", category: "Groceries" },
  { id: 33, name: "Peanut Butter", price: 180, image: "/Assets/products/peanut-butter-350g.jpg", category: "Groceries" },
  { id: 34, name: "Sugar", price: 50, image: "/Assets/products/sugar-1kg.jpg", category: "Groceries" },
  { id: 35, name: "Toor Dal", price: 130, image: "/Assets/products/toor-dal-1kg.jpg", category: "Groceries" },
  { id: 36, name: "Whole Wheat Atta", price: 240, image: "/Assets/products/whole-wheat-atta-5kg.jpg", category: "Groceries" },

  // Snacks
  { id: 37, name: "Granola Bars", price: 100, image: "/Assets/products/granola-bars-6-pk.jpg", category: "Snacks" },
  { id: 38, name: "Masala Namkeen", price: 45, image: "/Assets/products/masala-namkeen-200g.jpg", category: "Snacks" },
  { id: 39, name: "Popcorn", price: 50, image: "/Assets/products/popcorn-100g.jpg", category: "Snacks" },
  { id: 40, name: "Potato Chips", price: 30, image: "/Assets/products/potato-chips-150g.jpg", category: "Snacks" },
  { id: 41, name: "Roasted Almonds", price: 180, image: "/Assets/products/roasted-almonds-200g.jpg", category: "Snacks" },
  { id: 42, name: "Trail Mix", price: 140, image: "/Assets/products/trail-mix-250g.jpg", category: "Snacks" },

  // Beverages
  { id: 43, name: "Cold Brew Coffee", price: 120, image: "/Assets/products/cold-brew-coffee-500ml.jpg", category: "Beverages" },
  { id: 44, name: "Instant Coffee", price: 150, image: "/Assets/products/instant-coffee-100g.jpg", category: "Beverages" },
  { id: 45, name: "Mixed Fruit Juice", price: 90, image: "/Assets/products/mixed-fruit-juice-1l.jpg", category: "Beverages" },
  { id: 46, name: "Mineral Water", price: 60, image: "/Assets/products/mineral-water-1l-6pk.jpg", category: "Beverages" },
  { id: 47, name: "Orange Juice", price: 85, image: "/Assets/products/orange-juice-1l.jpg", category: "Beverages" },
  { id: 48, name: "Sparkling Lemonade", price: 95, image: "/Assets/products/sparkling-lemonade-1l.jpg", category: "Beverages" },

  // Frozen Foods
  { id: 49, name: "Chocolate Ice Cream", price: 150, image: "/Assets/products/chocolate-ice-cream-1l.jpg", category: "Frozen Foods" },
  { id: 50, name: "Frozen Green Peas", price: 65, image: "/Assets/products/frozen-green-peas-500g.jpg", category: "Frozen Foods" },
  { id: 51, name: "Frozen Paratha", price: 90, image: "/Assets/products/frozen-paratha-5-pk.jpg", category: "Frozen Foods" },
  { id: 52, name: "Frozen Prawns", price: 280, image: "/Assets/products/frozen-prawns-400g.jpg", category: "Frozen Foods" },
  { id: 53, name: "Vanilla Ice Cream", price: 140, image: "/Assets/products/vanilla-ice-cream-1l.jpg", category: "Frozen Foods" },
  { id: 54, name: "Veggie Nuggets", price: 110, image: "/Assets/products/veggie-nuggets-400g.jpg", category: "Frozen Foods" },

  // Personal Care
  { id: 55, name: "Body Lotion", price: 180, image: "/Assets/products/body-lotion-400ml.jpg", category: "Personal Care" },
  { id: 56, name: "Conditioner", price: 160, image: "/Assets/products/conditioner-340ml.jpg", category: "Personal Care" },
  { id: 57, name: "Face Wash", price: 120, image: "/Assets/products/face-wash-150ml.jpg", category: "Personal Care" },
  { id: 58, name: "Hand Sanitizer", price: 75, image: "/Assets/products/hand-sanitizer-200ml.jpg", category: "Personal Care" },
  { id: 59, name: "Herbal Soap", price: 60, image: "/Assets/products/herbal-soap-3-pk.jpg", category: "Personal Care" },
  { id: 60, name: "Shampoo", price: 190, image: "/Assets/products/shampoo-340ml.jpg", category: "Personal Care" },
  { id: 61, name: "Toothpaste", price: 85, image: "/Assets/products/toothpaste-150g.jpg", category: "Personal Care" },
];

const offers = [
  { productId: 8, discount: 20 },
  { productId: 11, discount: 15 },
  { productId: 30, discount: 10 },
  { productId: 20, discount: 25 },
  { productId: 49, discount: 20 },
  { productId: 12, discount: 15 },
];

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popular");
  const [showCart, setShowCart] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("aegon-cart")) || [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState([]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);

    return result;
  }, [category, search, sort]);

  // Add product to cart
  function addToCart(product) {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.id === product.id
      );

      const updatedCart = existing
        ? currentCart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: (item.quantity || 1) + 1 }
              : item
          )
        : [...currentCart, { ...product, quantity: 1 }];

      localStorage.setItem("aegon-cart", JSON.stringify(updatedCart));

      return updatedCart;
    });
  }

  // Wishlist
  function toggleWishlist(id) {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  const cartCount = cart.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  return (
    <div className="app">
      <div className="announcement">
        Free Delivery on Orders Above ₹499
        <span> | Use WELCOME50 for 50% OFF</span>
      </div>

      <header className="header">
        <a href="/" className="logo">
          AEGON<span>.</span>
        </a>

        <nav>
          <a href="/">Home</a>
          <a href="#about">About</a>
          <a href="#categories">Categories</a>
          <a className="active" href="/products">Products</a>
          <a href="#offers">Offers</a>

          <a
            href="#cart"
            onClick={(e) => {
              e.preventDefault();
              setShowCart(true);
              setShowLogin(false);
            }}
          >
            Cart ({cartCount})
          </a>
        </nav>

        <button
          type="button"
          className="login"
          onClick={() => {
            setShowLogin(true);
            setShowCart(false);
          }}
        >
          Login
        </button>
      </header>

      {showLogin && (
        <Login onClose={() => setShowLogin(false)} />
      )}

      <main>
        <section className="page-banner">
          <p>FRESHNESS AT YOUR DOORSTEP</p>
          <h1>Shop Fresh Groceries</h1>
          <p>Discover fresh products for your everyday needs.</p>
        </section>

        <section className="products-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OUR COLLECTION</p>
              <h2>Explore Products</h2>
            </div>

            <div className="product-count">
              Showing {filteredProducts.length} products
            </div>
          </div>

          <div className="filters">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "filter active" : "filter"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="toolbar">
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="popular">Popularity</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <button
                  className="wishlist"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                >
                  {wishlist.includes(product.id) ? "♥" : "♡"}
                </button>

                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>

                <div className="product-info">
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>

                  <div className="product-bottom">
                    <strong>₹{product.price}</strong>

                    <button onClick={() => addToCart(product)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="empty-message">No products found.</p>
          )}
        </section>

        <section className="offers-section" id="offers">
          <div className="section-heading">
            <span>Special Deals</span>
            <h2>Today's Best Offers</h2>
            <p>Save more on your favourite products!</p>
          </div>

          <div className="offers-grid">
            {offers.map((offer) => {
              const product = products.find(
                (item) => item.id === offer.productId
              );

              if (!product) return null;

              const discountedPrice = Math.round(
                product.price * (1 - offer.discount / 100)
              );

              return (
                <div className="offer-card" key={offer.productId}>
                  <span className="discount-tag">
                    {offer.discount}% OFF
                  </span>

                  <img src={product.image} alt={product.name} />

                  <h3>{product.name}</h3>

                  <p>
                    <del>₹{product.price}</del>{" "}
                    <strong>₹{discountedPrice}</strong>
                  </p>

                  <button onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {showCart && (
          <Cart
            cart={cart}
            setCart={setCart}
            onContinueShopping={() => setShowCart(false)}
          />
        )}
      </main>

      <footer className="footer">
        <h2>
          AEGON<span>.</span>
        </h2>
        <p>Fresh groceries. Better living.</p>
        <p>© 2026 AEGON. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
