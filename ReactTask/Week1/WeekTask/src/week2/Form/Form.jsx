import { useState } from "react";
import "./Form.css";

function Form() {
  const [data, Setdata] = useState({});
  const [row, setRow] = useState([]);

  function ChangeHandle(e) {
    const { name, value } = e.target;

    Setdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function Checked(e) {
    const { value, checked } = e.target;

    Setdata((prev) => {
      let updatedFood = [];

      if (checked) {
        updatedFood = [...updatedFood, value];
      } else {
        updatedFood = updatedFood.filter((item) => item !== value);
      }

      return {
        ...prev,
        foodType: updatedFood,
      };
    });
  }

  function SubmitHandle(e) {
    e.preventDefault();

    setRow((prev) => [...prev, data]);

    Setdata({});
  }

  function Delete(e) {
    setRow((prev) => prev.filter((value, index) => index !== e));
  }

  return (
    <div>
      <form onSubmit={SubmitHandle}>
        <input
          type="text"
          placeholder="Enter your name"
          name="per"
          onChange={ChangeHandle}
          value={data.per}
        />

        <input
          type="text"
          placeholder="Enter your Email"
          name="Email"
          onChange={ChangeHandle}
          value={data.Email}
        />

        <input
          type="text"
          placeholder="Enter your state"
          name="State"
          onChange={ChangeHandle}
          value={data.State}
        />

        <div>
          <label>Food:</label>

          <label>
            <input type="checkbox" value="breakFast" onChange={Checked} />
            BreakFast
          </label>

          <label>
            <input type="checkbox" value="lunch" onChange={Checked} />
            Lunch
          </label>

          <label>
            <input type="checkbox" value="dinner" onChange={Checked} />
            Dinner
          </label>
        </div>

        <button type="submit">Submit</button>
      </form>

      <table>
        <caption>Number of people</caption>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>State</th>
            <th>Food</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {row.map((item, index) => (
            <tr key={index}>
              <td>{item.per}</td>
              <td>{item.Email}</td>
              <td>{item.State}</td>
              <td>{item.foodType?.join(", ")}</td>
              <td>
                {" "}
                <button onClick={() => Delete(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Form;
