import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Disha For India | DISHA FOR INDIA FOUNDATION AND EDUCATIONAL TRUST",
  description: "DISHA FOR INDIA FOUNDATION AND EDUCATIONAL TRUST - We empower academicians, students, and youth to develop self-aware, healthy, happy, and wealthy lives.",
  icons: {
    icon: "https://dishaforindia.org/wp-content/themes/dishaforindia/assets/images/favicons/favicon-32x32.png",
    apple: "https://dishaforindia.org/wp-content/themes/dishaforindia/assets/images/favicons/apple-touch-icon.png",
  }
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
