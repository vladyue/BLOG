import Container from "@mui/material/Container";
import { Routes, Route } from "react-router-dom";
import { Header } from "./components";
import { Home, FullPost, Registration, AddPost, Login, TagPage } from "./pages";
import { useDispatch } from "react-redux";
import { fetchAuthorization } from "./redux/slices/auth.js";
import { useEffect } from "react";

function App() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchAuthorization());
    }, []);

  return (
    <>
      <Header />
      <Container maxWidth="lg">
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/posts/:id/edit" element={<AddPost />} />
            <Route path="/posts/:id" element={<FullPost />} />
            <Route path="/add-post" element={<AddPost />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/tags/:tag" element={<TagPage />} />
        </Routes>
      </Container>
    </>
  );
}

export default App;
