export default function Footer() {
  return (
    <footer className="mt-10 bg-bg-dark px-4 py-10 text-gray-300">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 text-sm md:grid-cols-4">
        <div><h4 className="mb-3 heading-font text-white">About</h4><p>About ElectroMart</p><p>Careers</p></div>
        <div><h4 className="mb-3 heading-font text-white">Help</h4><p>Payments</p><p>Shipping</p></div>
        <div><h4 className="mb-3 heading-font text-white">Policies</h4><p>Returns Policy</p><p>Terms of Use</p></div>
        <div><h4 className="mb-3 heading-font text-white">Social</h4><p>Instagram</p><p>LinkedIn</p></div>
      </div>
    </footer>
  );
}
