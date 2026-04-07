# Movie Recommender System with TensorFlow

This project is a simple movie recommendation system built as part of my postgraduate studies in **Applied AI for Software Engineering**.

The goal here is not to build the most complex recommender in the world, but to **understand the fundamentals behind recommendation systems**, including:

* how to structure data
* how to encode features
* how to train a model
* and how to generate recommendations based on user behavior

---

## What this project does

The application allows you to:

* Load a catalog of movies
* Select a user
* Track watched movies
* Train a machine learning model (TensorFlow.js)
* Generate personalized recommendations

If no user is selected, you see the full movie catalog.
Once a user is selected, the system switches to **recommended movies based on the trained model**.

---

## How it works (in simple terms)

This project uses a **supervised learning approach**.

### 1. Data encoding

Each movie is transformed into a numeric vector based on:

* Year
* IMDb rating
* Meta score
* Age rating
* Genres
* Director
* Cast

Each user is represented by the **average vector of the movies they have watched**.

If a user has not watched anything, the system falls back to using **age as the main signal** (cold start scenario).

---

### 2. Training

We combine:

```
[user vector + movie vector] → model → score
```

The model learns to predict how relevant a movie is for a given user.

Training happens in the browser using **TensorFlow.js**.

---

### 3. Recommendation

When a user is selected:

* Movies already watched are ignored
* The model scores all remaining movies
* Results are sorted by score
* Top recommendations are displayed

---

## Cold start problem

Some users in the dataset have no watched movies on purpose.

This simulates a real-world scenario where:

> "We know nothing about the user yet."

In this case, recommendations rely mostly on:

* user age
* general patterns learned during training

---

## Tech stack

* Vue 3 (Composition API)
* TensorFlow.js
* SCSS

---

## Project structure (simplified)

```
src/
  components/        → UI components
  composables/       → state management (users, movies, training)
  services/          → ML logic (encoding, training, recommendation)
  views/
    HomeView.vue     → main screen
```

---

## Running the project

```bash
npm install
npm run dev
```

---

## Final thoughts

This project helped me understand that recommendation systems are not magic.

They are:

* data + representation + patterns

And even a simple approach can already produce interesting results.

---

👩‍💻 Built as part of my learning journey in AI applied to software engineering.
