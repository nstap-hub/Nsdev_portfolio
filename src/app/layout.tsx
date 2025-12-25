import "../../globals.css"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
       <div className="min-h-screen bg-linear-to-b from-indigo-700 to-zinc-900">
          
             <main className="md:pt-5 ">
            
                {children}
            </main>
            
        </div>
        </body>
    </html>
  );
}
