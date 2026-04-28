import qrCode from "../assets/Qrcode 1.png";
import googlePlay from "../assets/png-transparent-google-play-store-logo-google-play-app-store-android-wallets-text-label-logo.png";
import appStore from "../assets/download-appstore.png";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-5">
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-zinc-50">Exclusive</h3>
          <p className="text-sm text-zinc-300">Subscribe</p>
          <p className="text-sm text-zinc-300">Get 10% off your first order</p>
          <div className="flex items-center rounded-xl border border-zinc-800 bg-[#111111] px-3 py-2 text-sm text-zinc-400">
            <span>Enter your email</span>
          </div>
        </div>

        <div className="space-y-3 text-sm text-zinc-300">
          <h4 className="text-base font-bold text-zinc-50">Support</h4>
          <p>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
          <p>exclusive@gmail.com</p>
          <p>+88015-88888-9999</p>
        </div>

        <div className="space-y-3 text-sm text-zinc-300">
          <h4 className="text-base font-bold text-zinc-50">Account</h4>
          <p>My Account</p>
          <p>Login / Register</p>
          <p>Cart</p>
          <p>Wishlist</p>
          <p>Shop</p>
        </div>

        <div className="space-y-3 text-sm text-zinc-300">
          <h4 className="text-base font-bold text-zinc-50">Quick Link</h4>
          <Link to="/about" className="block hover:text-cyan-300">About</Link>
          <p>Privacy Policy</p>
          <p>Terms Of Use</p>
          <p>FAQ</p>
          <Link to="/contact" className="block hover:text-cyan-300">Contact</Link>
        </div>

        <div className="space-y-4 text-sm text-zinc-300">
          <h4 className="text-base font-bold text-zinc-50">Download App</h4>
          <p>Save $3 with App New User Only</p>
          <div className="grid grid-cols-[80px_1fr] gap-4">
            <div className="h-20">
              <img src={qrCode} alt="QR Code" className="h-full w-full object-contain" />
            </div>
            <div className="space-y-2">
              <div className="h-9">
                <img src={googlePlay} alt="Google Play" className="h-full w-full object-contain" />
              </div>
              <div className="h-9">
                <img src={appStore} alt="App Store" className="h-full w-full object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-zinc-800 py-4 text-center text-xs text-zinc-400">
        Copyright Exclusive 2026. All rights reserved.
      </div>
    </footer>
  );
}
