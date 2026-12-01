import "./globals.css";

export const metadata = {
  title: "Weather App",
  description: "Live weather information powered by WeatherAPI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}