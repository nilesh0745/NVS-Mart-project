 // Sample product data
    const products = [
      {
        id: 1,
        name: "Classic White T-Shirt",
        price: 19.99,
        rating: 4.5,
        description: "A timeless white tee.",
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSiIu2rIOdlt6L-YDO0jA50vQ7ItuPcuGvUQMOF_WfBO0c1t1YTlAzTNRlDZwUiUJ0E09wkGNh2hRvziKTVHf0y9jIQl4FaAIz0UmGwt3BHwv40BuZrlEwa&usqp=CAc"
      },
      {
        id: 2,
        name: "Blue Denim Jeans",
        price: 49.99,
        rating: 4.0,
        description: "Comfortable blue jeans.",
        image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRwqQx47K9xsOEL_10uAHfuAYcYfh6RrGDrIUS0gWvkYJ3VJEJKxYXakPBU-85VoYRYeOUrOP0XxRd05C-gyDTxLc3kYRx0wDsfEKoZ9SfB31Pk8zu5TVlIpA&usqp=CAc"
      },
      {
        id: 3,
        name: "Blue Denim Jeans",
        price: 49.99,
        rating: 4.0,
        description: "Comfortable blue jeans.",
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRkqzlGojus0RLeS8s59Weewej5-uxraLmOjZzb-M0Ol_qaaEizZ3YmQOXWDUdPj5iwAph9IeLt2xPoZJLHTAPPnPCVUCDLOaoU2u8bkLeNlZOXgUtVEPCLsDUpS0-l99yPANiNew&usqp=CAc"
      },
      {
        id: 5,
        name: " Men's Running Shoes",
        price: 449.99,
        rating: 4.0,
        description: "Comfortable blue jeans.",
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQWxUvmHhQCcnN39omCtFYkx5XMpVup1eA9_BUgYgDh98S0jNA6CrgVgiQdaIVWQDqHfDhPRHFSnEaUt7YLb6_z9dMYaIE9TVtmon7gzxA7PuLw5-rpLitnPg"
      },
      // Add more products as needed
    ];

    // Retrieve cart from localStorage or initialize empty array
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Function to display products
    function displayProducts(productList) {
      const productGrid = document.getElementById("productGrid");
      productGrid.innerHTML = "";
      productList.forEach(product => {
        const col = document.createElement("div");
        col.className = "col-md-3";
        col.innerHTML = `
          <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="img-fluid product-image" />
            <h5>${product.name}</h5>
            <p>${product.description}</p>
            <p><strong>$${product.price.toFixed(2)}</strong></p>
            <p class="rating">${"★".repeat(Math.floor(product.rating))}${"☆".repeat(5 - Math.floor(product.rating))}</p>
            <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
          </div>
        `;
        productGrid.appendChild(col);
      });
    }

    // Function to add product to cart
    function addToCart(productId) {
      const product = products.find(p => p.id === productId);
      if (product) {
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        document.getElementById("cartCount").textContent = cart.length;
      }
    }

    // Function to search products
    function searchProducts() {
      const query = document.getElementById("searchInput").value.toLowerCase();
      const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
      displayProducts(filteredProducts);
    }

    // Initial display
    displayProducts(products);
    // Update cart count on page load
    document.getElementById("cartCount").textContent = cart.length;