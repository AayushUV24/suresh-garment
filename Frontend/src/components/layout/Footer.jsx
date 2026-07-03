import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="hidden md:block bg-[#23384d] text-white mt-16">

      {/* Main Footer */}
      <div className="px-8 lg:px-16 py-12">
        <div className="max-w-[1400px] mx-auto">

          <div className="grid grid-cols-3 gap-16">
            
            <div>
              <h3 className="text-xl mb-6">Suresh Garments & Sarees Center</h3>
              <ul className="space-y-3 text-gray-300">
                <li><Link to="/about" className="hover:text-orange-400">About Us</Link></li>
                <li><Link to="/terms" className="hover:text-orange-400">Terms & Conditions</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-orange-400">Privacy Policy</Link></li>
                <li><Link to="/returns-policy" className="hover:text-orange-400">Returns & Refund Policy</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl mb-6">Help</h3>
              <ul className="space-y-3 text-gray-300">
                <li><Link to="/track-order" className="hover:text-orange-400">Track Order</Link></li>
                <li><Link to="/faq" className="hover:text-orange-400">FAQs</Link></li>
                <li><Link to="/returns" className="hover:text-orange-400">Returns</Link></li>
                <li><Link to="/payments" className="hover:text-orange-400">Payments</Link></li>
                <li><Link to="/customer-care" className="hover:text-orange-400">Customer Care</Link></li>
               </ul>
            </div>

            <div>
              <h3 className="text-xl mb-6">Shop By</h3>
              <ul className="space-y-3 text-gray-300">
                <li><Link to="/products/category/sarees" className="hover:text-orange-400">Sarees</Link></li>
                <li><Link to="/products/category/shirts" className="hover:text-orange-400">Shirts</Link></li>
                <li><Link to="/products/category/kurtis" className="hover:text-orange-400">Kurtis</Link></li>
                <li><Link to="/products/category/jeans" className="hover:text-orange-400">Jeans</Link></li>
               </ul>
            </div>

          </div>

          <div className="border-t border-gray-500 mt-12 pt-8 flex justify-between items-center">
            <div>
              <h4 className="text-lg mb-4">Payment Methods</h4>
              <div className="flex gap-4 text-gray-300">
                <span>COD</span>
                <span>UPI</span>
                <span>Cards</span>
                <span>Net Banking</span>
              </div>
            </div>

            <div>
              <h4 className="text-lg mb-4">Secure Payments</h4>
              <p className="text-gray-300">256-bit SSL Encryption</p>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;