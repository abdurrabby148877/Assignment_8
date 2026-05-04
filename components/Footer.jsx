export default function Footer() {
  return (
    <footer className="bg-[#FF9D43] text-white pt-10 pb-5 px-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-bold mb-4">SUNCART</h3>
          <p className="text-sm">Your one-stop summer essentials store — sunglasses, outfits, skincare & beach gear.</p>
          <div className="mt-4 space-y-1 text-sm">
            <p>Privacy Policy</p>
            <p>Terms of Service</p>
          </div>
        </div>
        <div>
          <h3 className="font-bold mb-4">CONTACT</h3>
          <p className="text-sm">📧 support@suncart.com</p>
          <p className="text-sm">📞 +1 (800) SUN-CART</p>
          <p className="text-sm">📍 Miami Beach, FL, USA</p>
        </div>
        <div>
          <h3 className="font-bold mb-4">FOLLOW US</h3>
          <div className="flex space-x-4">
            <span>Twitter</span>
            <span>YouTube</span>
            <span>Facebook</span>
          </div>
        </div>
      </div>
      <div className="text-center mt-10 text-xs border-t border-white/20 pt-5">
        © 2026 SunCart. All rights reserved.
      </div>
    </footer>
  );
}