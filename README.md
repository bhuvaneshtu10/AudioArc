# 🎙️ AudioArc

### Spin a topic. Beat the clock. Find your voice.

Freezing when someone says “say a few words”? AudioArc gives you a random topic and a countdown, so you can practise before it counts.

**[▶ Start speaking](https://audioarc-zeta.vercel.app)**

---

## System Architecture

<img width="2254" height="1284" alt="image" src="https://github.com/user-attachments/assets/7ca7cce8-5931-4a29-81ec-fc6807b9f680" />


## Forder Structure
```
AudioArc/
├── index.html             # Main page, topic generator, spinning animation and speech timer
├── auth.html              # Email/password login, registration and Google OAuth
├── profile.html           # User profile, practice history and speech statistics
├── styles.css             # Shared styling, glassmorphism, responsive layout and themes
├── app.js                 # Session management, username, progress tracking and profile logic
├── client.js              # Supabase client initialization and API configuration
├── package.json           # JavaScript dependencies and Supabase SDK
├── package-lock.json      # Dependency versions and installation consistency
└── README.md              # Project overview, features and usage instructions
```
## How it works

1. **Pick a field**, from Technology to Personal.
2. **Spin** for one of 250 topics.
3. **Prepare**, or skip straight to the mic.
4. **Speak** until the timer stops you.
5. **Come back tomorrow** and grow your streak 

## What you get

- **Your pace:** set preparation and speaking times
- **Streaks:** current and longest, with a small celebration
- **A daily nudge:** a new line of motivation each day
- **Your profile:** most-practised fields and recent topics
- **Easy sign-in:** email or Google

## Screenshots

<p align="center">
  <img width="720" alt="AudioArc screenshot 1" src="https://github.com/user-attachments/assets/347ff93d-e1b8-407a-9fe6-3fee6a974e82" />
</p>

<p align="center">
  <img width="600" alt="AudioArc screenshot 2" src="https://github.com/user-attachments/assets/2b9af6d2-de00-4907-9e97-6d17e6e6f2f5" />
</p>

<p align="center">
  <img width="350" alt="AudioArc screenshot 3" src="https://github.com/user-attachments/assets/504e90c5-a17a-4b1c-9005-ce11c54fd782" />
</p>

## Built with

HTML, CSS, JavaScript, Supabase (sign-in and streaks) and Vercel.

## Run it locally

```bash
git clone https://github.com/bhuvaneshtu10/AudioArc.git
cd AudioArc
python3 -m http.server 3000
```

Then open `http://localhost:3000`. To sign in locally, add that address to the allowed redirect URLs in Supabase.

## Made by
[BTU](https://instagram.com/artistic_btu)
