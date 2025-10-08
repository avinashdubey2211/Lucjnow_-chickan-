
import React from "react";
import { FaInstagram, FaFacebook } from "react-icons/fa";


const Return = () => {
  return (
    <>
    <div className="w-full min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="text-center text-xs sm:text-sm md:text-base text-gray-600 py-2">
        Home › Return & Exchange Policy
      </div>

      {/* Page Title */}
      <div className="w-full h-16 flex items-center justify-center bg-[#fef9f3] text-xl sm:text-2xl md:text-3xl font-semibold text-black">
        Return & Exchange Policy
      </div>

      {/* Thank You Message */}
      <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#17595f] text-center mt-10 px-4">
        Thank you for shopping with lucknowichikan.com
      </div>

      {/* Description */}
      <p className="text-sm sm:text-base font-bold text-gray-900 text-start px-4 mt-4">
        Our team prides itself on following through with our commitment, ensuring a hassle-free experience for our customers.
      </p>

      <h1 className="text-sm sm:text-base md:text-lg font-bold text-[#000000] text-start mt-10 px-4">
        WE WANT YOU TO BE HAPPY WITH YOUR PURCHASE AND IN CASE OF ANY INCONVENIENCES WE ARE HAPPY TO HELP. WE ARE
        <br />
        READY TO EXCHANGE YOUR PRODUCT IN FOLLOWING CONDITIONS
      </h1>

      <ul className="list-disc list-inside text-xs sm:text-sm md:text-base text-gray-900 py-4 px-6 mt-4 space-y-2">
        <li>All items must be in their original packaging with product tags intact</li>
        <li>All items must be unworn, unused, unwashed and in their original condition</li>
        <li>Original receipts would need to be included</li>
        <li>All items would need to be purchased originally from www.lucknowichikan.com</li>
        <li>Mirror and Mukaish items are only available for size exchange till last size</li>
      </ul>

      <p className="text-red-600 text-sm sm:text-base font-bold text-start px-8 mt-4">
        If none of the above conditions are met, we regret to inform that we are unable to process any claims for exchanges regardless that the items have been mailed back to us.
        <br /> WE DO NOT REFUND IN ANY CONDITION, WE OFFER ONLY EXCHANGE.
      </p>

      {/* Defects Section */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#17595f] text-center mt-10 px-4">
        IN CASE OF DEFECTS AND MISSING ITEMS:
      </h2>

      <p className="text-sm sm:text-base text-gray-900 text-start px-8 mt-4">
        We accept exchange only if the product is defective and if it meets all the conditions mentioned above.
      </p>

      <p className="text-sm sm:text-base text-gray-900 text-start px-8 mt-6">
        In case of defect or any item is missing from the order we would require a clear uncut parcel opening video to verify the claims and advise our customers to always record a clear uncut video of the delivered product for faster claims.
      </p>

      {/* Sizing Issues */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#17595f] text-center mt-10 px-4">
        IN CASE OF SIZING ISSUES:
      </h2>

      <p className="text-sm sm:text-base text-gray-900 text-start px-8 mt-6">
        We send the exact size you purchase but still if it doesn't fit you, we accept exchange{" "}
        <span className="text-red-600 font-semibold">
          but the customer has to bear any extra cost incurred in exchange like shipping charges and pickup charges.
        </span>
        <br />
        Last Size of the product <span className="text-blue-600 font-semibold">Cannot be Returned or Exchanged into Larger Sizes.</span>
        <br />
        Products which are Out of Stock will not be Exchanged or Returned,{" "}
        <span className="text-green-600 font-semibold">Bottomwear are not available for size exchanges.</span>
      </p>

      {/* Validity Section */}
      <div className="flex flex-col md:flex-row justify-start items-start md:items-center gap-4 md:gap-10 px-4 md:px-16 py-10 mt-10">
        <span className="text-xl sm:text-2xl font-semibold text-[#17595f]">VALIDITY FOR</span>
        <span className="text-xl sm:text-2xl font-semibold text-[#17595f]">EXCHANGES & RETURNS</span>
      </div>

      <p className="text-sm sm:text-base text-gray-900 text-start px-8 py-5 mt-6 space-y-2">
        All exchanges and returns would need to be raised within 03 days of the delivery. There could be a difference in the motifs as all the products on www.lucknowichikan.com are hand embroidered.{" "}
        <span className="text-red-600 font-semibold"> (EXCHANGES ARE NOT ACCEPTABLE IN SUCH CASES) </span>
        There could be a difference in color due to lighting effects or due to screen resolution and color balance.{" "}
        <span className="text-red-600 font-semibold"> (EXCHANGES ARE NOT ACCEPTABLE IN SUCH CASES) </span>
        We are committed to delivering high-quality garments that meet the expectations of all our customers. To ensure cleanliness, product integrity, and fairness to all shoppers, we require all clothing items be handled and tried on with care and respect as most of our articles are intricate and handmade with special care.{" "}
        <span className="text-red-600 font-semibold"> (EXCHANGES ARE NOT ACCEPTABLE IF PRODUCT IS FURTHER STRETCHED TO ITS LIMIT AND LEADS TO DAMAGES IN FABRIC) </span>
        Products are non-exchangeable nor returnable bought on special sale days.
      </p>

      {/* Garment Care */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#17595f] text-center mt-10 px-4">
        GARMENT CARE
      </h2>

      <ul className="list-disc list-inside text-sm sm:text-base text-[#000000] py-4 px-8 mt-4 space-y-2">
        <li>We recommend all Chikankari articles to hand wash in cold water or dry clean only.</li>
        <li>Do not soak and scrub the product and dry it in shade.</li>
        <li>Do not iron directly, put a cloth on top to iron. Do not iron on embellishments.</li>
        <li>If it is naturally dyed, it might bleed during the first few washes. Don't get scared.</li>
        <li>Do not use any hard detergent on any of our products as it can damage the color, fabric and embroidery.</li>
        <li>Mirror products are only dry cleaned and never washed with water.</li>
        <li>We are happy to help you if all items are unworn, unused, unwashed and in their original condition.</li>
      </ul>

      {/* Cancellation Policy */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#17595f] text-center mt-10 px-4">
        Cancellation Policy
      </h2>

      <p className="text-sm sm:text-base font-semibold text-[#000000] text-center mt-10 px-4">
        No cancellations will be accepted once order is placed.
      </p>

      {/* Exchange Process */}
      <div className="text-sm sm:text-base text-gray-900 text-start px-4 sm:px-8 mt-6 space-y-4">
        <p>You can initiate the exchange of the order by writing us at</p>

        <p>
          WhatsApp Us at:{" "}
          <a
            href="http://wa.me/+919918241824"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-semibold underline"
          >
            http://wa.me/+919918241824
          </a>
        </p>

        <ul className="list-disc list-inside space-y-2 mt-2">
          <li>Once we receive an exchange request it will be processed by our team which will validate the reason for return/exchange.</li>
          <li>Once the request is approved you will be provided the mailing address to ship back the shipment to us.</li>
          <li>Once the item is received by us and passes the quality check you will be offered the resolution.</li>
          <li>If the product fails the quality check it will be shipped back to you after a payment of INR 100. No monetary refund will be issued.</li>
          <li>In case of customised orders, no exchange or refund will be done.</li>
        </ul>

        <p className="mt-4 font-semibold">Exchange / Return for International Orders</p>
        <p>No exchange / return is applicable on international orders. For any size related queries please feel free to contact us before you place an order.</p>
      </div>
    </div>

     <footer className="bg-[#17595f] text-gray-700 py-10 px-6 md:px-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Column 1 - Logo & Social Icons */}
              <div className="flex flex-col items-start md:items-center">
                {/* Logo */}
                <img
                  src="https://lucknowichikan.com/cdn/shop/files/image_1.png?v=1718821398&width=540"
                  alt="Logo"
                  className="w-36 md:w-40 mb-4 object-contain"
                />
    
                {/* Social Icons */}
                <div className="flex gap-4 text-2xl md:text-3xl">
                  <a
                    href="#"
                    className="flex items-center justify-center w-10 h-10 bg-white text-[#17595f] rounded-full hover:bg-[#17595f] hover:text-white transition"
                  >
                    <FaInstagram />
                  </a>
                  <a
                    href="#"
                    className="flex items-center justify-center w-10 h-10 bg-white text-[#17595f] rounded-full hover:bg-[#17595f] hover:text-white transition"
                  >
                    <FaFacebook />
                  </a>
                </div>
              </div>
    
              {/* Column 2 - Links */}
              <div className="flex flex-col space-y-2 text-sm">
                <h3 className="text-base text-white font-semibold mb-2">Quick Links</h3>
                <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
                  {[
                    "About Us",
                    "Contact Us",
                    "News",
                    "FAQs",
                    "Our Story",
                    "Size Chart",
                    "Privacy Policy",
                    "Terms & Conditions",
                    "Shipping Policy",
                    "Refund & Return Policy",
                  ].map((item, i) => (
                    <a key={i} href="#" className="text-white transition hover:underline">
                      {item}
                    </a>
                  ))}
                </div>
              </div>
    
              {/* Column 3 - Newsletter */}
              <div className="text-sm flex flex-col">
                <h3 className="text-base text-white font-semibold mb-2">Newsletter</h3>
                <p className="mb-4 text-white">
                  Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full sm:flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none text-black"
                  />
                  <button className="px-4 py-2 bg-white text-[#17595f] text-sm rounded-md hover:bg-[#13494d] hover:text-white transition w-full sm:w-auto">
                    Sign Up
                  </button>
                </div>
              </div>
            </div>
          </footer>
    
          <div className="flex flex-col sm:flex-row items-center justify-between bg-white px-6 md:px-16 py-4 gap-4 sm:gap-0">
            {/* Left side - Copyright */}
            <p className="text-xs text-gray-500 text-center sm:text-left">
              © 2025 Lucknowi Chikan. Powered by Shopify
            </p>
    
            {/* Right side - Logos */}
            <div className="flex justify-center sm:justify-end gap-2">
              <img
                src="https://lucknowichikan.com/cdn/shop/files/image_13.png?v=1718824847"
                alt="Payment Logo"
                className="h-10 object-contain"
              />
            </div>
          </div>
    </>
  );
};

export default Return;
