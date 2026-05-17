const fs = require('fs');
const path = require('path');

const components = {
  'common/Header.jsx': 'export default function Header() { return <header className="container"><div className="flex-between"><h2>Store</h2><nav>Home</nav></div></header>; }',
  'common/Footer.jsx': 'export default function Footer() { return <footer className="container"><p>&copy; 2026 Store</p></footer>; }',
  'home/HeroBanner.jsx': 'export default function HeroBanner() { return <section className="container card"><div style={{padding: "4rem 2rem", textAlign: "center"}}><h1>Welcome to our Store</h1><button className="btn-primary">Shop Now</button></div></section>; }',
  'home/ProductRow.jsx': 'export default function ProductRow({ title }) { return <section className="container"><h3>{title}</h3><div className="grid-cols-4"><div className="card">Product</div></div></section>; }',
  'shop/ProductGrid.jsx': 'export default function ProductGrid() { return <div className="grid-cols-3"><div className="card">Item</div></div>; }',
  'shop/SidebarFilter.jsx': 'export default function SidebarFilter() { return <aside><h4>Filters</h4></aside>; }',
  'product/ImageGallery.jsx': 'export default function ImageGallery() { return <div>Gallery</div>; }',
  'product/ProductInfo.jsx': 'export default function ProductInfo() { return <div><h1>Product Name</h1><button className="btn-primary">Add to Cart</button></div>; }',
  'cart/CartItem.jsx': 'export default function CartItem() { return <div className="card flex-between"><span>Item</span><span>$10</span></div>; }',
  'cart/CartTotal.jsx': 'export default function CartTotal() { return <div className="card"><h3>Total</h3><button className="btn-primary">Checkout</button></div>; }',
  'checkout/AddressForm.jsx': 'export default function AddressForm() { return <form><input placeholder="Address" /></form>; }',
  'checkout/Payment.jsx': 'export default function Payment() { return <div>Payment Method</div>; }'
};

const pages = {
  'index.jsx': 'import Head from "next/head"; import Header from "@/components/common/Header"; import Footer from "@/components/common/Footer"; import HeroBanner from "@/components/home/HeroBanner"; import ProductRow from "@/components/home/ProductRow"; export default function Home() { return (<div><Head><title>Home | E-Commerce</title></Head><Header/><main><HeroBanner/><ProductRow title="Featured Products"/></main><Footer/></div>); }',
  'shop.jsx': 'import Header from "@/components/common/Header"; import Footer from "@/components/common/Footer"; import ProductGrid from "@/components/shop/ProductGrid"; import SidebarFilter from "@/components/shop/SidebarFilter"; export default function Shop() { return (<div><Header/><main className="container flex-between"><SidebarFilter/><ProductGrid/></main><Footer/></div>); }',
  'product/[id].jsx': 'import Header from "@/components/common/Header"; import Footer from "@/components/common/Footer"; import ImageGallery from "@/components/product/ImageGallery"; import ProductInfo from "@/components/product/ProductInfo"; export default function Product() { return (<div><Header/><main className="container grid-cols-2"><ImageGallery/><ProductInfo/></main><Footer/></div>); }',
  'cart.jsx': 'import Header from "@/components/common/Header"; import Footer from "@/components/common/Footer"; import CartItem from "@/components/cart/CartItem"; import CartTotal from "@/components/cart/CartTotal"; export default function Cart() { return (<div><Header/><main className="container"><CartItem/><CartTotal/></main><Footer/></div>); }',
  'checkout.jsx': 'import Header from "@/components/common/Header"; import Footer from "@/components/common/Footer"; import AddressForm from "@/components/checkout/AddressForm"; import Payment from "@/components/checkout/Payment"; export default function Checkout() { return (<div><Header/><main className="container"><AddressForm/><Payment/></main><Footer/></div>); }',
  'account/login.jsx': 'export default function Login() { return <div className="container card flex-center" style={{height: "50vh"}}><h1>Login</h1></div>; }',
  'account/profile.jsx': 'export default function Profile() { return <div className="container"><h1>Profile</h1></div>; }',
  'account/orders.jsx': 'export default function Orders() { return <div className="container"><h1>Orders</h1></div>; }',
  'info/about.jsx': 'export default function About() { return <div className="container"><h1>About Us</h1></div>; }',
  'info/contact.jsx': 'export default function Contact() { return <div className="container"><h1>Contact</h1></div>; }',
  'info/faq.jsx': 'export default function Faq() { return <div className="container"><h1>FAQ</h1></div>; }',
  'admin/dashboard.jsx': 'export default function Dashboard() { return <div className="container"><h1>Admin Dashboard</h1></div>; }',
  'admin/products.jsx': 'export default function AdminProducts() { return <div className="container"><h1>Manage Products</h1></div>; }',
  'admin/orders.jsx': 'export default function AdminOrders() { return <div className="container"><h1>Manage Orders</h1></div>; }',
  'admin/customers.jsx': 'export default function Customers() { return <div className="container"><h1>Customers</h1></div>; }',
  'admin/inventory.jsx': 'export default function Inventory() { return <div className="container"><h1>Inventory</h1></div>; }',
  'admin/marketing.jsx': 'export default function Marketing() { return <div className="container"><h1>Marketing</h1></div>; }',
  'admin/reports.jsx': 'export default function Reports() { return <div className="container"><h1>Reports</h1></div>; }'
};

const services = {
  'firebase.js': 'export const db = {}; // TODO: Initialize Firebase',
  'payments.js': 'export const processPayment = () => {}; // TODO: Payment setup'
};

const createFiles = (base, filesObj) => {
  for (const [relPath, content] of Object.entries(filesObj)) {
    const fullPath = path.join(__dirname, base, relPath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content);
  }
};

createFiles('src/components', components);
createFiles('src/pages', pages);
createFiles('src/services', services);

console.log("All files generated successfully!");
