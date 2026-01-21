document.getElementById('btn').addEventListener('click', function(event) {
    event.preventDefault();
    let age = document.getElementById('age').value;
    if (age >= 18 ){
     document.getElementById('statusMessage').innerText = 'Good Job! Successfully Submitted';
     document.getElementById('statusMessage').style.color = "green"
    } else {
        document.getElementById('statusMessage').innerText  = 'Try Again';
    }
    document.getElementById('resetBtn').addEventListener('click', function() {
        document.getElementById('statusMessage').innerText = '';
    })

})  