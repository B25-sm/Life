import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Navbar from '@/components/Header1'
import AnnouncementBar from '@/components/topComponents/AnnouncementBar'
import '@/styles/globals.css'

export default function App({ Component, pageProps }) {
  return (
    <div>
      <AnnouncementBar />
      {/*<Header />*/}
      <Navbar />
      <Component {...pageProps} />
      <Footer />
    </div>
  )
}

/*import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function App({ Component, pageProps }) {
  return (
    <div>
      <Navbar />
        <Component {...pageProps} />
      <Footer />
    </div>
  );
}*/
