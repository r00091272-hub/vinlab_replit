import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home2 from "@/pages/Home2";
import ProductsPage from "@/pages/Products";
import ProductDetailPage from "@/pages/ProductDetail";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminProductsList from "@/pages/admin/ProductsList";
import AdminProductForm from "@/pages/admin/ProductForm";
import AdminCategoriesList from "@/pages/admin/CategoriesList";
import AdminCategoryForm from "@/pages/admin/CategoryForm";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { CtaSection } from "@/components/sections/CtaSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Blog } from "@/components/sections/Blog";
import { Footer } from "@/components/sections/Footer";

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="min-h-screen w-full bg-white text-slate-900">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <FeaturedProducts />
        <CtaSection />
        <WhyChooseUs />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/home-2" component={Home2} />
      <Route path="/products" component={ProductsPage} />
      <Route path="/products/:slug" component={ProductDetailPage} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/products" component={AdminProductsList} />
      <Route path="/admin/products/new" component={AdminProductForm} />
      <Route path="/admin/products/:id/edit" component={AdminProductForm} />
      <Route path="/admin/categories" component={AdminCategoriesList} />
      <Route path="/admin/categories/new" component={AdminCategoryForm} />
      <Route path="/admin/categories/:id/edit" component={AdminCategoryForm} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
