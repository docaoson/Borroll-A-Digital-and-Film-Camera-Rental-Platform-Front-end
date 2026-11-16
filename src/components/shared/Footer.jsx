import { Link } from "react-router-dom";

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61596440062572";
const ZALO_URL = "https://zalo.me/0913764995";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <h3>BORROLL</h3>
          <p>
            Thuê máy ảnh phim và kỹ thuật số theo nhu cầu cá nhân và dự án sáng
            tạo.
          </p>
        </div>

        <div>
          <h4>Điều hướng</h4>
          <ul>
            <li>
              <Link to="/">Trang chủ</Link>
            </li>
            <li>
              <Link to="/cameras">Danh mục thiết bị</Link>
            </li>
            <li>
              <Link to="/about">Về BORROLL</Link>
            </li>
            <li>
              <Link to="/support">Hỗ trợ & FAQ</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Thông tin liên hệ</h4>
          <ul className="footer-contact-list">
            <li>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                <span className="footer-contact-icon fb">
                  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.5 21v-8h2.7l.4-3h-3.1V8c0-.9.3-1.5 1.5-1.5h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.4V10H7.5v3H10v8h3.5Z" />
                  </svg>
                </span>
                <span>Facebook: BORROLL</span>
              </a>
            </li>
            <li>
              <a
                href={ZALO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                <span className="footer-contact-icon zalo">
                  <svg aria-hidden="true" focusable="false" viewBox="0 0 28 24" fill="none">
                    <path d="M3 5.2c0-1.2 1-2.2 2.2-2.2h17.6C24 3 25 4 25 5.2v10.1c0 1.2-1 2.2-2.2 2.2h-9l-5.2 3.4v-3.4H5.2C4 17.5 3 16.5 3 15.3V5.2Z" fill="white" />
                    <text x="14" y="13.4" textAnchor="middle" fill="#0068ff" fontSize="7" fontWeight="800" fontFamily="Arial, sans-serif">Zalo</text>
                  </svg>
                </span>
                <span>Zalo: 0913 764 995</span>
              </a>
            </li>
            <li>Hotline: 0866 747 114</li>
            <li>Email: contact@borroll.vn</li>
          </ul>
        </div>

        <div>
          <h4>Chi nhánh cửa hàng</h4>
          <ul>
            <li>Tây Hồ: 18 Xuân Diệu · 0866747114</li>
            <li>Thanh Xuân: 42 Nguyễn Trãi · 0866747115</li>
            <li>Giờ mở cửa: 09:00 – 21:00 hàng ngày</li>
          </ul>
        </div>
      </div>

      <div className="container footer-note">
        <p>Student project – E-Business, Hanoi University</p>
      </div>
    </footer>
  );
}

export default Footer;
