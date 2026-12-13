import { Route, Routes } from "react-router-dom"
import { LanguageProvider } from "./context/LanguageContext"
import { ContentProvider } from "./context/ContentContext"
import { Layout } from "./components/Layout"
import { Home } from "./pages/Home"
import { About } from "./pages/About"
import { Leadership } from "./pages/Leadership"
import { Opportunities } from "./pages/Opportunities"
import { OpportunityDetail } from "./pages/OpportunityDetail"
import { Businesses, Capabilities, Partnerships, Portfolio } from "./pages/SimplePages"
import { Markets } from "./pages/Markets"
import { Book, Contact, Investors, NotFound } from "./pages/Contact"
import { Admin } from "./pages/Admin"

export default function App() {
  return (
    <LanguageProvider>
      <ContentProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="leadership" element={<Leadership />} />
            <Route path="opportunities/australia" element={<Opportunities scope="australia" />} />
            <Route path="opportunities/international" element={<Opportunities scope="international" />} />
            <Route path="opportunity/:id" element={<OpportunityDetail />} />
            <Route path="capabilities" element={<Capabilities />} />
            <Route path="partnerships" element={<Partnerships />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="markets" element={<Markets />} />
            <Route path="businesses" element={<Businesses />} />
            <Route path="investors" element={<Investors />} />
            <Route path="contact" element={<Contact />} />
            <Route path="book" element={<Book />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="admin" element={<Admin />} />
        </Routes>
      </ContentProvider>
    </LanguageProvider>
  )
}
