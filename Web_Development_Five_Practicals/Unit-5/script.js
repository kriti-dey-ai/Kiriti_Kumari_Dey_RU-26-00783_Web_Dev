// Serve over HTTP to load the JSON file.
const student = document.getElementById('student');
if (location.protocol === 'file:') {
  student.textContent = 'Open through a local web server to load student.json.';
} else {
  fetch('student.json')
    .then(function(response) {
      if (!response.ok) { throw new Error('Unable to load student data'); }
      return response.json();
    })
    .then(function(data) {
      student.textContent = data.name + ' | ' + data.course + ' | ' + data.university;
    })
    .catch(function() { student.textContent = 'Student data could not be loaded.'; });
}
