import { useEffect, useState } from "react";

import "./App.css";

function App() {
  const [getUser, setGetUser] = useState([]);
  const [showUser, setShowUser] = useState([]);
  const [inputSearch, setInputSearch] = useState("");
  const [age, setAge] = useState("desc");
  const [gender, setGender] = useState("all");

  const GetUserDetail = async () => {
    const response = await fetch("https://dummyjson.com/users");
    const data = await response.json();
    setGetUser(data.users);
    setShowUser(data.users);
  };

  const handleInputChange = (e) => {
    setInputSearch(e.target.value);
  };

  useEffect(() => {
    let filterData = [...getUser];

    if (inputSearch) {
      filterData = filterData.filter(
        (user) =>
          user?.firstName?.toLowerCase().includes(inputSearch.toLowerCase()) ||
          user?.lastName?.toLowerCase().includes(inputSearch.toLowerCase()) ||
          user?.gender?.toLowerCase().includes(inputSearch.toLowerCase()) ||
          user?.hair?.color?.toLowerCase().includes(inputSearch.toLowerCase()),
      );
    }

    //gender

    if (gender !== "all") {
      filterData = filterData.filter(
        (user) => user.gender.toLowerCase() === gender,
      );
    }

    //age

    filterData.sort((a, b) => (age === "asc" ? a.age - b.age : b.age - a.age));

    setShowUser(filterData);
  }, [inputSearch, gender, age, getUser]);

  const handleAge = () => {
    setAge((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  const handleGender = (e) => {
    setGender(e.target.value);
  };

  useEffect(() => {
    GetUserDetail();
  }, []);

  return (
    <>
      <h1>Table Search Filter</h1>

      <input
        type="text"
        className="searchInput"
        placeholder="Search..."
        onChange={handleInputChange}
        name="search"
      />

      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">id</th>
            <th scope="col">Name</th>
            <th scope="col">
              Gender{" "}
              <select onChange={handleGender}>
                <option value="all">All</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
            </th>
            <th scope="col">HairColor</th>
            <th scope="col">
              Age <i className="fa-solid fa-sort" onClick={handleAge}></i>
            </th>
          </tr>
        </thead>
        <tbody>
          {showUser.map((user, index) => {
            return (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{`${user.firstName}   ${user.lastName}`}</td>
                <td>{user.gender}</td>
                <td>{user.hair.color}</td>
                <td>{user.age}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

export default App;
