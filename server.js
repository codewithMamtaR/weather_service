import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());

app.get("/weather", async (req, res) => {
const city = req.query.city || "London";

  try {


    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_KEY}&units=metric`;
    const furl=`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${process.env.WEATHER_KEY}&units=metric`;

    const [response, response1] = await Promise.all([
        fetch(url),
        fetch(furl)
    ]);

    if(!response.ok || !response1.ok)
        {
          return res.status(500).json({
            error: `HTTP error | current: ${response.status}, forecast: ${response1.status}`
          });


            
        }
        const data=await response.json();
        const data1=await response1.json();
    

    
        res.json({ current: data, forecast: data1 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));