import { useState } from "react";
import boy from "../assets/boy.svg";
import girl from "../assets/girl.svg";
import "./personList.css";

function PersonList() {
  const [data, setData] = useState([
    { id: 1, name: "ก้อง", gender: "ชาย" },
    { id: 2, name: "น้ำ", gender: "หญิง" },
    { id: 3, name: "โจ้", gender: "ชาย" },
    { id: 4, name: "พลอย", gender: "หญิง" },
  ]);

  const [show, setShow] = useState(true);

  const deletePerson = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  return (
    <div className="container">
      <div className="header">
        <h1>จำนวนประชากร {data.length} คน</h1>
        <button onClick={() => setShow(!show)}>
          {show ? "ซ่อน" : "แสดง"}
        </button>
      </div>

      <ul>
        {show &&
          data.map((item) => (
            <li key={item.id} className="person">
              <img
                src={item.gender === "ชาย" ? boy : girl}
                width={50}
                height={50}
                alt="avatar"
              />
              <h3>{item.name}</h3>
              <button onClick={() => deletePerson(item.id)}>ลบ</button>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default PersonList;
