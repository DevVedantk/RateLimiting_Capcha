import express from 'express';


const app = express();

app.use(express.json());

let validotp={};


app.post("/generate-otp", (req, res) => {
     
    const { email } = req.body;
    console.log(`Generating OTP for ${email}`);

    const otp = Math.floor(Math.random()*1000000).toString().padStart(6, '0');

    validotp[email] = otp;
    console.log(`OTP for ${email} is ${otp}`);

    res.status(200).json({ message: "OTP generated successfully" });
})


app.post("/verify-otp", (req, res) => {
     const  {email,otp,resetpassword}=req.body;
     
      if(validotp[email] && validotp[email] == otp){
        console.log(`password reset for ${email} is ${resetpassword}`);
        res.json({
            success:true
        })
      } else {
        res.json({
            success:false
        })
      }
})




//this is with captcha implementation
//this is not complete but sort of it's look like this
//secrete and toekn will be get from the front end and we will verify it with the cloudflare turnstile api
// all available in the cloudflare turnstile documentation

app.post("/verify-otp", (req, res) => {
     const { email, otp, newPassword, token } = req.body;
  console.log(token);

  let formData = new FormData();
	formData.append('secret', SECRET_KEY);
	formData.append('response', token);

  const url = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
	const result = await fetch(url, {
		body: formData,
		method: 'POST',
	});
  const challengeSucceeded = (await result.json()).success;

  if (!challengeSucceeded) {
    return res.status(403).json({ message: "Invalid reCAPTCHA token" });
  }

   
  //after this we will check the otp and reset the password if it's correct
  //continue other backend logic and code

})


app.listen(3000, () => {
    console.log("Server is running on port 3000");
})