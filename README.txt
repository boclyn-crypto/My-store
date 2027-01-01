1. Edit products.js (brands, sizes, prices) and PHONE in index.html.
2. Put this folder on GitHub and import it at vercel.com.
3. In Vercel > Settings > Environment Variables add GEMINI_API_KEY, then redeploy.
Never put the key in index.html or send it in a chat.
Before going live: add rate limiting to api/chat.js and a spending limit in Google, so others cannot run up your usage.
