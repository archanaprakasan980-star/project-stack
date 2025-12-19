import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import BookList from "./pages/BookList";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import AdminUsers from "./pages/AdminUsers";
import AdminRents from "./pages/AdminRents";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ManageBooks from "./pages/ManageBooks";
import AddBook from "./pages/AddBook";
import Welcome from "./pages/Welcome";
import ViewUsers from "./pages/ViewUsers";
import BookDetails from "./pages/BookDetails";
import AdminRentedBooks from "./pages/AdminRentedBooks";




export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/booklist" element={<BookList />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        
<Route path="/admin/dashboard" element={<AdminDashboard />} />
<Route path="/admin/manage-books" element={<ManageBooks />} />
<Route path="/admin/add-book" element={<AddBook />} />
<Route path="/admin/users" element={<AdminUsers />} />
<Route path="/admin/rents" element={<AdminRents />} />
<Route path="/welcome" element={<Welcome />} />
<Route path="/admin/users" element={<ViewUsers />} />
<Route path="/book/:id" element={<BookDetails />} />
<Route path="/admin/rents" element={<AdminRentedBooks />} />







      </Routes>
    </BrowserRouter>
  );
}
