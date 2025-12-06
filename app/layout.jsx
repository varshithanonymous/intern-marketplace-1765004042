
        import './globals.css';
        import Navbar from '../components/Navbar';
        export const metadata = { 
            title: "Internship Marketplace: Insights, Trends, and Affordable Opportunities", 
            description: "Explore the latest trends in the internship marketplace and learn how to sell internships or find affordable internship opportunities to gain a competitive edge in the job market." 
        };
        export default function RootLayout({ children }) {
            return (
                <html lang="en">
                    <body>
                        <Navbar />
                        {children}
                    </body>
                </html>
            );
        }
        