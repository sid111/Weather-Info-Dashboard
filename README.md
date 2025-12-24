# Weather Info Dashboard

A simple React (Vite) app that fetches and displays real-time weather data from the OpenWeatherMap API.  
Handles **loading**, **error**, and **success** states cleanly for better user experience.

---

## 🔹 Features
- Search current weather by city name  
- Loading spinner during API request  
- Error messages for invalid city, network failure, or API limit  
- Success state shows temperature, humidity, and condition  

---

## 🔹 Tech Stack
- HTML / CSS  
- JavaScript (React + Vite v7)  
- OpenWeatherMap API  

---

## 🔹 Project Setup
1. Install dependencies  
   ```bash
   npm install
   ```
2. Run the development server  
   ```bash
   npm run dev
   ```
   or just double-click **run.bat**  

3. Open [http://localhost:5173](http://localhost:5173) in your browser  

---

## 🔹 API Info
Insert Open Weather API key inside `WeatherSearch.jsx`:
```
const API_KEY = '887e68441bc7dd8a736afb677fcd5043';
```

---

## 🔹 Files Overview
```
src/
 ├─ App.jsx
 ├─ main.jsx
 ├─ styles.css
 └─ components/
     ├─ WeatherSearch.jsx
     └─ WeatherCard.jsx
run.bat
README.md
```

---

**End of README**
