const { Client, Databases, ID } = require('node-appwrite');

module.exports = async (req, res) => {
  const client = new Client()
    .setEndpoint(process.env.APPWRITE_FUNCTION_ENDPOINT)
    .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);

  const databases = new Databases(client);
  const payload = JSON.parse(req.payload);

  if (!payload.email) {
    return res.json({ error: 'Email is required.' }, 400);
  }

  try {
    const document = await databases.createDocument(
      'waitlist_db',
      'subscribers',
      ID.unique(),
      { email: payload.email }
    );
    res.json({ subscriberId: document.$id });
  } catch (e) {
    console.error(e);
    res.json({ error: 'Failed to subscribe. The email might already be on the waitlist.' }, 500);
  }
};