const express = require("express");
const fileUpload = require("express-fileupload");
const path = require("path");

const filesPayloadExists = require('./middleware/filesPayloadExists');
const fileExtLimiter = require('./middleware/fileExtLimiter');
const fileSizeLimiter = require('./middleware/fileSizeLimiter');

const PORT = process.env.PORT || 3500;

const app = express();

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});



// Upload route with middleware chain
app.post('/upload',
    fileUpload({ createParentPath: true }),                 
    filesPayloadExists,                                               // files exist
    fileExtLimiter(['.png', '.jpg', '.jpeg']),                               // file extension allowed
    fileSizeLimiter,                                                                  // file size limit

    // runs only if all above 3 validations pass
    (req, res) => {
        const files = req.files
        console.log(files)

        Object.keys(files).forEach(key => {
            const filepath = path.join(__dirname, 'files', files[key].name)
            files[key].mv(filepath, (err) => {                                                       // move file to desired folder
                if (err) return res.status(500).json({ status: "error", message: err })
            })
        })

        return res.json({ status: 'success', message: Object.keys(files).toString() })
    }
)




app.listen(PORT, () => console.log(`Server running on port ${PORT}`));







{ /*    above summarizes the flow of file upload and validation process:
    
User uploads file
      ↓
express-fileupload parses
      ↓
filesPayloadExists ✔
      ↓
fileExtLimiter ✔
      ↓
fileSizeLimiter ✔
      ↓
save files to /files
      ↓
success response

*/} 