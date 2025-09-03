const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const sgMail = require('@sendgrid/mail');

const SENDGRID_API_KEY = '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'; 
sgMail.setApiKey(SENDGRID_API_KEY);

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Main.html'));
});

app.post('/subscribe', async (req, res) => {
  const { email, FirstName, LastName } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'A valid Email address is necessary.' });
  }

  const msg = {
    to: email,
    from: 'malhotrasahil263@gmail.com', 
    replyTo: 'malhotrasahil263@gmail.com', 
    subject: 'Welcome to Deakin University!',
    text: `Hi ${FirstName || ''} ${LastName || ''},\n\nThank you for joining Dev@DEAKIN!`,
  };

  try {
    await sgMail.send(msg);
    console.log('Email Sent Successfully!!');
    res.status(200).json({ message: 'Welcome email sent successfully!' });
  } catch (error) {
    console.error('SendGrid error:', error);
    res.status(500).json({ error: error.message || 'An error occurred while sending email' });
  }
});

app.listen(8000, () => {
  console.log("Server running at 8000");
});
