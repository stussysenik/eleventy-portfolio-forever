export default async function handler(req, res) {
  const host = req.headers.host;
  const protocol = host.includes('localhost') ? 'http' : 'https';
  const url = new URL(req.url, `${protocol}://${host}`);
  const code = url.searchParams.get('code');

  if (!code) {
    res.status(400).send('Missing code parameter');
    return;
  }

  try {
    const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: process.env.GITHUB_OAUTH_CLIENT_ID,
        client_secret: process.env.GITHUB_OAUTH_CLIENT_SECRET,
        code,
        redirect_uri: `${protocol}://${host}/api/callback`,
      }),
    });

    const tokenData = await tokenResponse.json();

    if (tokenData.error) {
      res.status(400).send(`Error: ${tokenData.error_description || tokenData.error}`);
      return;
    }

    res.setHeader('Content-Type', 'text/html');
    res.send(`<!DOCTYPE html>
<html>
<head>
  <title>Authenticating...</title>
</head>
<body>
  <script>
    window.opener.postMessage({
      type: 'authorization:github:success',
      payload: { token: '${tokenData.access_token}' }
    }, '*');
    window.close();
  </script>
  <p>Authentication successful. You can close this window.</p>
</body>
</html>`);
  } catch (error) {
    res.status(500).send('Authentication failed');
  }
}
