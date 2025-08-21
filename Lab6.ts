type EmailNotification = { email: string; subject: string }
type SMSNotification = { phone: string; message: string }

function sendNotification(shape: EmailNotification| SMSNotification){

    if("email" in shape && "subject" in shape){
        console.log(`Sending EMAIL to ${shape.email}: ${shape.subject}`)
    }
    else if("phone" in shape && "message" in shape){
        console.log(`Sending SMS to ${shape.phone}: ${shape.message}`)
    }

}

sendNotification({ email: "user@test.com", subject: "Welcome!" });
// 👉 Sending EMAIL to user@test.com: Welcome!

sendNotification({ phone: "0812345678", message: "OTP: 1234" });
// 👉 Sending SMS to 0812345678: OTP: 1234
