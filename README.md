# Express Log Viewer

This is a simple Express.js app to view server log files (.txt) in your browser.

## Usage

1. Place your log file (e.g., `error.log`) in the same directory as `app.js`.
2. By default, the app reads `error.log`. To change the file, edit the `LOG_FILE_PATH` in `app.js`.
3. Install dependencies:
   
   npm install express

4. Start the server:
   
   node app.js

5. Open your browser and go to [http://localhost:3000](http://localhost:3000)

## Error Handling
- If the log file is missing or inaccessible, a clear error message is shown in the browser.

---

**For security:**
- Do not expose this app to the public internet without authentication.
- Only use for internal debugging purposes.
