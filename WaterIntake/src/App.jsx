import { useState } from "react";

import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    gender: "",
    age: 0,
    weight: 0,
    activity: "",
    atmosphere: "",
  });

  const activityMap = {
    normal: 6,
    medium: 12,
    high: 18,
  };

  const atmosMap = {
    normal: 6,
    cold: 12,
    hot: 12,
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { gender, activity, age, weight, atmosphere } = formData;

    if (
      age === "" ||
      activity === "" ||
      atmosphere === "" ||
      !gender ||
      !weight
    ) {
      alert("All feilds are required");
      return;
    }

    let waterIntake = 0;

    const ageD = parseInt(age);

    const atmosD = atmosMap[atmosphere];
    const activityD = activityMap[activity];
    const weightInLbs = parseInt(weight) * 2.2;

    if (ageD > 10 && gender === "male") {
      waterIntake = weightInLbs * 0.6 + atmosD + activityD;
    } else if (ageD < 10 && gender === "male") {
      waterIntake = weightInLbs * 0.65 + atmosD + activityD;
    } else if (ageD > 10 && gender === "female") {
      waterIntake = weightInLbs * 0.55 + atmosD + activityD;
    } else if (ageD < 10 && gender === "female") {
      waterIntake = weightInLbs * 0.65 + atmosD + activityD;
    }

    const waterLiter = waterIntake / 33.814;

    alert(
      `Your water intake should be ${waterLiter.toFixed(2)} liter in a day.`,
    );
  };

  return (
    <>
      <h1>Water Intake</h1>

      <form className="form">
        <div className="basicOutliner">
          <h3>Gender</h3>
          <div className="genderBase">
            <div>
              <input
                type="radio"
                onChange={handleChange}
                name="gender"
                id="gender"
                value="female"
              />
              <label>Female</label>
            </div>
            <div className="genderMale">
              <input
                type="radio"
                onChange={handleChange}
                name="gender"
                id="gender"
                value="male"
              />
              <label> Male</label>
            </div>
          </div>
        </div>

        <div className="basicOutliner">
          <h3>Age</h3>
          <div>
            <input
              type="number"
              placeholder="Enter your age"
              onChange={handleChange}
              name="age"
              value={formData.age}
              min="1"
            />
          </div>
        </div>

        <div className="basicOutliner">
          <h3>Weight</h3>
          <div>
            <input
              type="number"
              placeholder="Enter your weight in KG"
              onChange={handleChange}
              name="weight"
              value={formData.weight}
              min="1"
            />
          </div>
        </div>

        <div className="basicOutliner">
          <h3>Activity</h3>
          <div>
            <select onChange={handleChange} name="activity">
              <option>Select</option>
              <option value="normal">Normal</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className="basicOutliner">
          <h3>Atmosphere</h3>
          <div>
            <select onChange={handleChange} name="atmosphere">
              <option>Select</option>
              <option value="normal">Normal</option>
              <option value="cold">Cold</option>
              <option value="hot">Hot</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={handleSubmit}
        >
          Submit
        </button>
      </form>
    </>
  );
}

export default App;
