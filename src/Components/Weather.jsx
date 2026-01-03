import { useState } from "react";
import "./Weather.css";
import axios from "axios";
import search from "../assets/searchbar.png";

export default function Weather() {
  const apikey = "86648b27d712c71d3b1329168061d6de";
  const [data, setData] = useState();
  const [city, setCity] = useState("");
  function click() {
    const fetchapi = async () => {
      try {
        const response = await axios.get(
          ` https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apikey}`
        );
        console.log(response.data);
        setData(response.data);
      } catch (e) {
        console.log(e);
      }
    };
    fetchapi();
  }

  return (
    <div className="wallpaper">
      <div className="container">
        <div className="search-bar">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            type="text"
            placeholder="enter city name"
          />
          <button onClick={click}>
            <img src={search} alt="search-img" />
          </button>
        </div>
        {data && (
          <div className="lol">
            <h2>{data.main.temp}° C</h2>
            <h1>{data.name}</h1>
          </div>
        )}
        <iframe
          className="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d34567890.1234567!2d30.802498!3d26.820553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14368976c35c36e9%3A0x2c45a00925c4c444!2sEgypt!5e0!3m2!1sen!2seg!4v1698290000000!5m2!1sen!2seg"
        ></iframe>
      </div>
    </div>
  );
}
