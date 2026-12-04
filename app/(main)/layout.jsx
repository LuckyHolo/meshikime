import AppHeader from "@/components/AppHeader";
import AppFooter from "@/components/AppFooter";

export default function MainLayout({ children }) {
  return (
    <div>
      <AppHeader />
      <main>{children}</main>
      <AppFooter />
    </div>
  );
}
