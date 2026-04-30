// Web APIs
function createFormData() {
    const formData = new FormData();
    formData.append('username', 'john');
    formData.append('avatar', fileInput.files[0]);
    return formData;
}
