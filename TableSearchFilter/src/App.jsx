import { useEffect, useState } from "react";

import "./App.css";
import Modal from "./Modal";

function App() {
  const [getUser, setGetUser] = useState([]);
  const [showUser, setShowUser] = useState([]);
  const [inputSearch, setInputSearch] = useState("");
  const [age, setAge] = useState("desc");
  const [gender, setGender] = useState("all");
  const [addNewUser, setAddNewUser] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    hair: {
      color: "",
    },
    age: "",
  });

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

  const handleFormData = (e) => {
    const { name, value } = e.target;
    if (name === "hairColor") {
      let tempData = { ...formData };

      tempData.hair.color = value;

      setFormData((prev) => ({ ...prev, tempData }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault;
    setShowUser((prev) => [...prev, formData]);
    setFormData({
      firstName: "",
      lastName: "",
      gender: "",
      hair: {
        color: "",
      },
      age: "",
    });
    setAddNewUser(false);

    console.log(formData, "form");
  };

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
      <button onClick={() => setAddNewUser(true)}>Add User</button>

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

      <Modal handleClose={setAddNewUser} show={addNewUser}>
        <h1>Hello</h1>
        <form>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              FirstName
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              name="firstName"
              value={formData.firstName}
              onChange={handleFormData}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              LastName
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              name="lastName"
              value={formData.lastName}
              onChange={handleFormData}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Gender
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              name="gender"
              value={formData.gender}
              onChange={handleFormData}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Age
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              name="age"
              value={formData.age}
              onChange={handleFormData}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Hair-Color
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              name="hairColor"
              value={formData?.hair?.color}
              onChange={handleFormData}
            />
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </form>
      </Modal>
    </>
  );
}

export default App;
