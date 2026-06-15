const express = require('express');
const router = express.Router();

// POST /api/contact/newsletter
router.post('/newsletter', (req, res) => {
  const { email } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.',
    });
  }

  // Log the email (in production, this would save to Supabase)
  console.log(`📧 Newsletter signup: ${email}`);

  // TODO: Save to Supabase when connected
  // const { data, error } = await supabase
  //   .from('newsletter')
  //   .insert([{ email }]);

  return res.json({
    success: true,
    message: "You're on the list! 🎉",
  });
});

module.exports = router;
