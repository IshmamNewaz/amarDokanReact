import React from "react";

function Footer() {
  return (
    <>
      {/* footer */}
      <footer className="bg-card border-t border-border pt-12 pb-2 bg-primary ">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary-foreground">
                {" "}
                Rantas Super Food-Bringing Natures Goodness to Your Home
              </h3>
              <p className="text-primary-foreground text-sm leading-relaxed">
                Looking for food thats as pure as nature intended? AmarDukaan is
                your trusted online destination for safe, healthy, and organic
                essentials-delivered right across Bangladesh. From golden
                mustard oil and rich pure ghee to sweet organic honey, fresh
                dates,powerful chia seeds, and crunchy nuts-every product is
                handpicked with care to give you unmatched purity, freshness,
                and nutrition. No shortcuts. No compromise. Just wholesome
                goodness, straight to yourdoorstep. Whether youre on a wellness
                journey or simply love clean, natural food. AmarDukaan makes
                healthy living easier-and tastier-than ever.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary-foreground">
                Quick Links
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="/"
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/products"
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    Products
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary-foreground">
                Customer Service
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    FAQs
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    Returns & Exchanges
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary-foreground">
                Newsletter
              </h3>
              <p className="text-primary-foreground/70 text-sm mb-4">
                Subscribe to get updates on new arrivals and special offers
              </p>
            </div>
          </div>
        </div>
        <div className="text-primary-foreground text-sm text-center">
          <p>&copy; 2026 Rantas Super Food. All rights reserved.</p>
          <p>Designed & Developed by

            <a
              className="text-primary-foreground"
              href="https://www.mrudoy.me">
              Mahmudur Rahman
            </a>
          </p>
        </div>
      </footer >
    </>
  );
}

export default Footer;
