import { useEffect, useState } from "react";

function Twowaybind() {
  const [name, setName] = useState("");
  const [rollno, setRollno] = useState("");
  const [email, setEmail] = useState("");
  const [dept, setDept] = useState("");
  const [year, setYear] = useState("");
  const [city, setCity] = useState("");
  const [photo, setPhoto] = useState("");

  
  useEffect(() => {
    setName(localStorage.getItem("username") || "");
    setRollno(localStorage.getItem("username1") || "");
    setEmail(localStorage.getItem("username2") || "");
    setYear(localStorage.getItem("username3") || "");
    setDept(localStorage.getItem("username6") || "");
    setCity(localStorage.getItem("username4") || "");
    setPhoto(localStorage.getItem("username5") || "");
  }, []);

  const save = () => {
    if (name) localStorage.setItem("username", name);
    if (rollno) localStorage.setItem("username1", rollno);
    if (email) localStorage.setItem("username2", email);
    if (year) localStorage.setItem("username3", year);
    if (dept) localStorage.setItem("username6", dept);
    if (city) localStorage.setItem("username4", city);
    if (photo) localStorage.setItem("username5", photo);
  };

  
  const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setPhoto(imageUrl);
        }
    };

  return (
    <>
      <h4>Name : </h4>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />

      <h4>RollNo : </h4>
      <input
        type="text"
        placeholder="Enter RollNo"
        value={rollno}
        onChange={(e) => setRollno(e.target.value)}
      />
      <br />

      <h4>Department : </h4>
      <input
        type="text"
        placeholder="Enter Department"
        value={dept}
        onChange={(e) => setDept(e.target.value)}
      />
      <br />

      <h4>Email : </h4>
      <input
        type="text"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />

      <h4>Year : </h4>
      <input
        type="text"
        placeholder="Enter Year"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />
      <br />

      <h4>City : </h4>
      <input
        type="text"
        placeholder="Enter City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <br />

      <h4>Upload Photo : </h4>
      <input type="file" accept="image/*" onChange={handlePhotoChange} />
      <br />
      <br />

      <button onClick={save}>Submit</button>

      {photo && (
        <div>
          <h2>Photo:</h2>
          <img src={photo} alt="Uploaded" width="150" />
        </div>
      )}

      <h2>Name : {name}</h2>
      <h2>RollNo : {rollno}</h2>
      <h2>Department : {dept}</h2>
      <h2>Student Email : {email}</h2>
      <h2>Year : {year}</h2>
      <h2>City : {city}</h2>


      
    </>
  );
}

export default Twowaybind;
