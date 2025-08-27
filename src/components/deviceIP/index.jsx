// import './App.css';
import React, { useState, useEffect } from "react";
import axios from "axios";

function DeviceIP() {
  //creating IP state
  const [ip, setIP] = useState("");

  //creating function to load ip address from the API
  const getData = async () => {
    const res = await axios.get("https://geolocation-db.com/json/");
    setIP(res.data.IPv4);
  };

  useEffect(() => {
    //passing getData method to the lifecycle method
    getData();
  }, []);

  return (
    <>
      <div className="App">
        <h2>TESTE</h2>
        <h4>{ip}</h4>
      </div>
    </>
  );
}

export default DeviceIP;
