//import logo from './logo.svg';

import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import ProductCard from "./components/ProductCard";
import ProductList from "./components/ProductList";

const initialProducts = [
  {
    id: 1,
    name: 'Summer T-Shirt',
    price: 199000,
    image: '/Images/Nu1.jpg',
    status: 'Hàng mới',
    stock: 8
  },
  {
    id: 2,
    name: 'Classic Sunglasses',
    price: 299000,
    image: '/Images/Nu2.jpg',
    status: 'Giảm giá',
    stock: 5
  },
  {
    id: 3,
    name: 'Beach Shirt',
    price: 349000,
    image: '/Images/Nu3.jpg',
    status: 'Hàng hot',
    stock: 4
  }
];
//import 'bootstrap/dist/css/bootstrap.min/css';
function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header cartQuantity={0} />
      <main className="flex-grow-1">
        <HeroBanner />
        <ProductList products={initialProducts} />
      </main>

      <Footer />
    </div>
  );

  // return (
  //   <div className="App">
  //     <header className="App-header">       
  //       <Header />
  //       <HeroBanner />
  //       <ProductList />
  //       <ProductCard />
  //       <Footer />
  //     </header>
  //   </div>
  // );
}

export default App;
