export default function Navbar({ language, setLanguage, labels }) {
  return (
    <div className="navbar">

      <div className="nav-left">
        <img src="/logo.png" className="logo" />
        <div>
          <h3>{labels.navbarTitle}</h3>
          <p>{labels.navbarSubtitle}</p>
        </div>
      </div>

      <div className="nav-right">
        <button
          onClick={() =>
            setLanguage(language === "en" ? "kn" : "en")
          }
        >
          🌐 {language === "en" ? "English" : "ಕನ್ನಡ"}
        </button>

        <div className="profile">👤</div>
      </div>

    </div>
  );
}
