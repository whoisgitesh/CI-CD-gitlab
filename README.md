# 🎬 MovieFlix – Movie Discovery App

A modern movie discovery web application built with **React + Vite**, powered by **TMDB API** and **Appwrite**, and deployed using **Docker + GitLab CI/CD on AWS EC2**.

---

## 🚀 Live Demo

👉 http://13.201.63.16:5173/

---

## ✨ Features

* 🔍 Search and discover movies
* 🎥 Fetch real-time movie data from TMDB
* ❤️ Save & manage user data with Appwrite
* ⚡ Fast UI powered by Vite
* 🐳 Dockerized for easy deployment
* 🔄 Automated CI/CD pipeline using GitLab
* ☁️ Hosted on AWS EC2

---

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS

### Backend / APIs

* TMDB API (Movie data)
* Appwrite (Auth & Database)

### DevOps

* Docker
* GitLab CI/CD
* AWS EC2

---

## 📁 Project Structure

```
Movie_flix/
│
├── src/
│   ├── Components/
│   ├── assets/
│   ├── App.jsx
│   ├── appwrite.js
│
├── public/
├── dist/               # Production build
├── .env                # Environment variables
├── dockerfile
├── .dockerignore
├── package.json
└── vite.config.js
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root:

```
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
VITE_TMDB_API_KEY=your_tmdb_api_key

VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_project_id
```

⚠️ Note: All variables must start with `VITE_` (Vite requirement)

---

## 🧑‍💻 Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

App runs at:

```
http://localhost:5173
```

---

## 🏗️ Build for Production

```bash
npm run build
```

---

## 🐳 Docker Setup

### Build Image

```bash
docker build -t movie-flix .
```

### Run Container

```bash
docker run -d -p 5173:5173 movie-flix
```

---

## 🔄 CI/CD Pipeline (GitLab)

* Push code → GitLab pipeline triggers
* SSH into EC2
* Pull latest Docker image
* Stop old container
* Run new container

---

## ☁️ Deployment (AWS EC2)

* App hosted on EC2 instance
* Port exposed: `5173`
* Access via:

```
http://<EC2-IP>:5173
```

---

## ⚠️ Important Notes

* Do NOT use `localhost` in production API calls
* Vite environment variables are injected at build time
* Ensure `.env` is included during Docker build
* Use `http://` (not https) unless SSL is configured

---

## 🚧 Future Improvements

* 🌐 Add custom domain
* 🔒 Enable HTTPS (SSL)
* ⚡ Use Nginx for production serving
* 📦 Optimize Docker image size
* 🔄 Zero-downtime deployments

---

## 🙌 Acknowledgements

* TMDB API for movie data
* Appwrite for backend services
* AWS for hosting

---

## 👨‍💻 Author

**Gitesh Pal**

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!

