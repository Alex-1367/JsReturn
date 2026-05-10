// Modified to handle multiple files
function createFormDataWithMultipleFiles() {
    const fileInput = document.getElementById('avatar');
    const usernameInput = document.getElementById('username');
    
    const formData = new FormData();
    formData.append('username', usernameInput.value);
    
    // Append multiple files
    for (let i = 0; i < fileInput.files.length; i++) {
        formData.append(`avatar_${i}`, fileInput.files[i]);
        // Or use same field name for multiple files
        // formData.append('avatars[]', fileInput.files[i]);
    }
    
    return formData;
}