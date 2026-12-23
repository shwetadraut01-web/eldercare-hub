import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "ElderCare Hub - Safety for Elderly, Peace for Family",
  description:
    "Accessible, multilingual (EN/JP) eldercare safety platform featuring fall detection, SOS alert, medicine reminders, and a simple health dashboard for families worldwide.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white font-sans text-slate-900">
        <AppProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
            {children}
          </main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
