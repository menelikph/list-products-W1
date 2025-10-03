# 🛒 Product List App

## 📖 User Story

**As an** administrator user  
**I want** to display the list of products registered in the system  
**So that** I can verify each product’s details such as name, price, quantity, brand, category, image, and status.  

---

## ✅ Acceptance Criteria

- Products must be rendered to the DOM using the `.map()` method.  
- Each product card must display at least:  
  - SKU  
  - Name  
  - Brand  
  - Price (formatted with currency)  
  - Quantity  
  - Category  
  - Product Image  
  - Status (*active/inactive*)  
- If the list is empty, show the message:  
  👉 *"No products available"*  
- The rendering must be based on the provided `Product` interface.  
- The design should be responsive and visually clean using **Tailwind CSS**.  

---

## 🎯 Definition of Done

- The application runs without errors using `npm run dev`.  
- A **list of products** is displayed as modern styled cards.  
- Each card includes an image, details, and a status badge.  
- If no products exist, a friendly message is shown.  
- Code is organized into **components, interfaces, and data files**.  
- The UI is responsive and readable across devices.  

---

## 🛠 Tech Stack

- **Next.js** (React Framework)  
- **TypeScript** (Static typing)  
- **Tailwind CSS** (Utility-first CSS framework)  

---

## 📂 Project Structure

```bash
src/
├── components/
│   └── ProductCard.tsx     # Reusable card component
├── data/
│   └── products.ts         # Mock product list
├── interfaces/
│   └── product.ts          # Product interface definition
├── pages/
│   └── index.tsx           # Renders the product list
```

---

## ▶️ Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/product-list-app.git
   cd product-list-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open in the browser:
   👉 [http://localhost:3000](http://localhost:3000)  

---

## 🔮 Future Enhancements

- Connect to a **real API** instead of mock data.  
- Add **CRUD operations** (create, update, delete products).  
- Implement **search and filter** by name, brand, or category.  
- Add **authentication and roles** (e.g., Admin vs Customer).  

---

✨ This project delivers the **MVP for a product catalog** based on a user story approach, ensuring clarity, testability, and scalability.  