const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Change this to the path of your log file
const LOG_FILE_PATH = path.join(__dirname, 'error.log');

app.get('/', (req, res) => {
    fs.readFile(LOG_FILE_PATH, 'utf8', (err, data) => {
        if (err) {
            let message = 'Error: Unable to read log file.';
            if (err.code === 'ENOENT') {
                message = 'Error: Log file not found.';
            }
            return res.status(500).send(`<h1>${message}</h1>`);
        }
        res.send(`
            <h1>Error Log Viewer</h1>
            <pre style="background:#222;color:#eee;padding:1em;">${data}</pre>
        `);
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
