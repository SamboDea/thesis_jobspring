import "@/asset/style/globals.css";
import ReduxProvider from "@/provider/ReduxProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body suppressHydrationWarning className="min-h-screen">
                <ReduxProvider>
                    {children}
                </ReduxProvider>
            </body>
        </html>
    );
}