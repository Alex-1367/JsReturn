// with error handling
function createFormData() {
    const fileInput = document.getElementById('avatar');
    const usernameInput = document.getElementById('username');
    
    // Validation
    if (!usernameInput.value.trim()) {
        throw new Error('Username is required');
    }
    
    if (!fileInput.files || !fileInput.files[0]) {
        throw new Error('Please select a file');
    }
    
    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(fileInput.files[0].type)) {
        throw new Error('Please select an image file (JPEG, PNG, GIF)');
    }
    
    const formData = new FormData();
    formData.append('username', usernameInput.value.trim());
    formData.append('avatar', fileInput.files[0]);
    
    // Optional: append additional data
    formData.append('timestamp', new Date().toISOString());
    formData.append('fileSize', fileInput.files[0].size);
    
    return formData;
}