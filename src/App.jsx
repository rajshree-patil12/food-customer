import { Box } from "@mui/material";
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Footer from "./components/Footer";
import MyAppBar from './components/MyAppBar'
import Login from './components/Login'
import MyRoutes from './components/MyRoutes'
import { CssBaseline, GlobalStyles } from "@mui/material";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <CssBaseline />
      <GlobalStyles
        styles={{
          html: { overflowX: "hidden" },
          body: { overflowX: "hidden", margin: 0, padding: 0 },
        }}
      />
      <Box display="flex" flexDirection="column" minHeight="100vh">
        <MyAppBar />

        {/* Main content area */}
        <Box flex="1">
          <MyRoutes />
        </Box>

        {/* Sticky footer */}
        <Footer />
      </Box>
      
    </>
  )
}

export default App
