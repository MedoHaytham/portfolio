import "./globals.css";
import "react-toastify/dist/ReactToastify.css";

const SITE_TITLE = "Mohamed Haytham, MERN developer in Cairo";
const SITE_DESCRIPTION =
  "Booking systems, storefronts and admin panels built in React, Next.js, Node and MongoDB. Freelance MERN developer in Cairo, open for work.";

export const metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className='antialiased'
      >
        {
          children
        }
      </body>
    </html>
  );
}
