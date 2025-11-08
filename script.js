 $(document).ready(function(){
        $('#registerForm').submit(function(e){
            e.preventDefault()

            $('.error').text('')

            let fname = $('#fname').val().trim()
            let lname = $('#lname').val().trim()
            let email = $('#email').val().trim()
            let password = $('#password').val().trim()
            let cpassword = $('#cpassword').val().trim()

            let valid = true


            // First name

            if(fname===''){
                $('#fnameError').text('Enter your First Name')
                $('#fname').css('border','0.5px solid lightcoral')
                valid = false
            }
             else{
                $('#fnameError').text('')
                $('#fname').css('border','0.5px solid green')
                
             }

            // Last name

            if(lname===''){
                $('#lnameError').text('Enter your Last Name')
                $('#lname').css('border','0.5px solid lightcoral')
                valid = false
            }
            else{
                $('#lnameError').text(' ')
                $('#lname').css('border','0.5px solid green')
                
            }

            // Eamil

            if(email===''){
                $('#emailError').text('Enter your Email Address')
                $('#email').css('border','0.5px solid lightcoral')
                valid = false
            }
            else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
                $("#emailError").text("Enter a valid email");
                valid = false
            }
            else{
                $('#emailError').text('')
                $('#email').css('border','0.5px solid green')
                
            }

            // Password

            if(password===''){
                $('#passwordError').text('Enter your Password')
                $('#password').css('border','0.5px solid lightcoral')
                valid = false
            }
             else if(password.length < 8){
                $("#passwordError").text("Password must be at least 8 characters");
                valid = false
            }
            else{
                $('#passwordError').text('')
                $('#password').css('border','0.5px solid green')
                
            }





            // Confirm Password

            if(cpassword===''){
                $('#cpasswordError').text('Enter your Confirm Password')
                $('#cpassword').css('border','0.5px solid lightcoral')
                valid = false
            }
            else if(password !== cpassword){
                $('#cpasswordError').text('Passwords do not match')
                valid = false
            }
            else{
                $('#cpasswordError').text('')
                $('#cpassword').css('border','0.5px solid green')
            }





            if(valid){
                alert('Registeration Succesfull')
                $('#registerForm')[0].reset()
                // $('input').css('border','1px solid #ccc');
            }
        })
    })