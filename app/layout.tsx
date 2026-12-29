import "@fontsource-variable/inter";
import "./globals.css";
export const metadata = {
  title: "2 Brothers Importers | Nepal",
  description:
    "Shop imported electronics, accessories, tools and lifestyle products in Nepal.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* Browser extensions can add attributes such as cz-shortcut-listen before hydration. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
