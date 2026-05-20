import Header from "@/components/website/layout/header";
import Footer from "@/components/website/layout/footer";

import "@/asset/style/globals.css";
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-full flex flex-col bg-black text-white">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}