# Restaurant App

A minimal frontend + backend restaurant menu app.

How to run (Windows PowerShell):

1. Ensure MongoDB is running on `mongodb://127.0.0.1:27017` (the server expects a `restaurant` DB).
2. In PowerShell, from the project folder:

```powershell
cd 'C:\Users\harsh\OneDrive\Desktop\restaurent'
npm install express mongoose cors
npm start
```

3. Open your browser to: http://localhost:5000

Notes:
- The backend exposes `GET /menu` and `POST /menu` (stored in MongoDB).
- There is a simple `POST /order` endpoint which echoes a receipt (no DB persistence).
- If you want the app packaged with a complete `package.json` and locked dependencies, tell me and I will create it and install packages for you.
