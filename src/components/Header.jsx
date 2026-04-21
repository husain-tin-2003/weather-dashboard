import { WiDaySunny } from "react-icons/wi";

function Header() {
  return (
    <header className="app-header py-4">
      <div className="container">
        <div className="text-center">
          <h1 className="display-4 fw-bold text-white mb-2 d-flex align-items-center justify-content-center gap-2">
            <WiDaySunny size={60} />
            Weather Dashboard
          </h1>
          <p className="text-white-50 mb-0">
            Real-time weather information worldwide
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;
