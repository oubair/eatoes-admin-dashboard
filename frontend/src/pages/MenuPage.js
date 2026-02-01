import { useEffect, useState } from "react";
import api from "../api";
import useDebounce from "../hooks/useDebounce";

export default function MenuPage() {
  const [menu, setMenu] = useState([]);
const [search, setSearch] = useState("");
const debouncedSearch = useDebounce(search, 300);

const fetchMenu = async () => {
  const res = await api.get(
    debouncedSearch
      ? `/menu/search?q=${debouncedSearch}`
      : "/menu"
  );
  setMenu(res.data);
};

  const toggleAvailability = async (id) => {
    await api.patch(`/menu/${id}/availability`);
    fetchMenu();
  };

  const filteredMenu = menu.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

useEffect(() => {
  fetchMenu();
}, [debouncedSearch]);


  return (
    <div>
      <h2>Menu</h2>

 <input
  type="text"
  placeholder="Search menu items..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{ padding: 8, width: "300px", marginBottom: 20 }}
/>

      {filteredMenu.map(item => (
        <div key={item._id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>
          <p>Status: {item.isAvailable ? "Available" : "Not Available"}</p>
     <button onClick={() => toggleAvailability(item._id)}>
  Toggle Availability
</button>


        </div>
      ))}
    </div>
  );
}
