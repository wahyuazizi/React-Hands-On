import ShortAbout from "../molecules/Footer/ShortAbout"
import QuickLink from './../molecules/Footer/QuickLink';
import ContactUs from './../molecules/Footer/ContactUs';
import Copyright from '../atoms/Footer/Copyright'

export default function Footer(){
  return(
    <>
      <footer className="grid grid-cols-3 gap-8">
        <ShortAbout/>
        <QuickLink/>
        <ContactUs/>
      </footer>
      <Copyright/>
    </>
  )
}