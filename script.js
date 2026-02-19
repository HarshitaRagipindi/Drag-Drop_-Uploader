const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const fileList = document.getElementById('fileList');
const uploadBtn = document.getElementById('uploadBtn');

let files = [];

// Click to browse
dropZone.onclick = () => fileInput.click();

// Drag events
dropZone.ondragover = e => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
};

dropZone.ondragleave = () => dropZone.classList.remove('drag-over');

dropZone.ondrop = e => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    handleFiles(e.dataTransfer.files);
};

fileInput.onchange = e => handleFiles(e.target.files);

function handleFiles(newFiles) {
    files = [...files, ...newFiles];
    displayFiles();
    uploadBtn.style.display = files.length ? 'block' : 'none';
}

function displayFiles() {
    fileList.innerHTML = files.map((file, i) => 
        `<div class="file-item">
            <span>${file.name}</span>
            <button onclick="removeFile(${i})">×</button>
        </div>`
    ).join('');
}

function removeFile(index) {
    files.splice(index, 1);
    displayFiles();
    uploadBtn.style.display = files.length ? 'block' : 'none';
}

uploadBtn.onclick = () => {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    
    fetch('/upload', {
        method: 'POST',
        body: formData
    })
    .then(r => r.json())
    .then(data => console.log('Upload success:', data))
    .catch(err => console.error('Upload error:', err));
};