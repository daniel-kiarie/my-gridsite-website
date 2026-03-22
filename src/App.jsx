import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import image1 from "/typing.webp";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* MAIN LAYOUT */}
      <div className="site">
        {/* HEADER */}
        <header className="header">
          <h2>MyGridSite</h2>
          <nav>
            <a href="#dashboard">Dashboard</a>
            <a href="#gallery">Gallery</a>
            <a href="#pricing">Pricing</a>
            <a href="#blog">Blog</a>
          </nav>
        </header>

        {/* SIDEBAR */}
        <aside className="sidebar">
          <p>Menu</p>
          <ul>
            <li>Overview</li>
            <li>Analytics</li>
            <li>Reports</li>
            <li>Settings</li>
          </ul>
        </aside>

        {/* MAIN  CONTENT */}
        <main className="content">
          {/* DASHBOARD */}
          <section id="dashboard">
            <h3>Dashboard</h3>
            <div className="dashboard">
              <div className="card large">Revenue</div>
              <div className="card">Users</div>
              <div className="card">Orders</div>
              <div className="card">Traffic</div>
            </div>
          </section>

          {/* GALLERY */}
          <section id="gallery">
            <h3>Gallery</h3>
            <div className="gallery">
              <img className="photo" src={image1} alt="1" />
              <img className="photo" src={image1} alt="2" />
              <img className="photo" src={image1} alt="3" />
              <img className="photo" src={image1} alt="4" />
              <img className="photo" src={image1} alt="5" />
              <img className="photo" src={image1} alt="6" />
            </div>
          </section>

          {/* PRICING */}
          <section id="pricing">
            <h3>Pricing</h3>
            <div className="pricing">
              <div className="plan">Post</div>
              <div className="plan">Pro</div>
              <div className="plan">Premium</div>
            </div>
          </section>

          {/* BLOG */}
          <section id="blog">
            <h3>Blog</h3>
            <div className="blog">
              <div className="post">
                <div>
                  <h4>Post One in AI</h4>
                  <p>Learning MERN Stack</p>
                </div>
                <img className="photo" src={image1} alt="photo" />
              </div>
              <div className="post">Post Two</div>
              <div className="post">Post Three</div>
              <div className="post">Post Four</div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="footer">@ 2026 MyGridSite</footer>
      </div>
    </>
  );
}

export default App;
