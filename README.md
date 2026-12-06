## How it works
1. The frontend sends your promt via POST/chat to the proxy-key service running on Render.
2. proxy-key attaches the private API key on the server and forwards the request to Gemini.
3. proxy-key returns only Gemini's response to the page, which renders the answer.

## Where the key is
Your secret lives in a Render environment variable named GEMINI_API_KEY. It never touches this repository, the client code, or the browser -a quick search for "AIza" across the repo confirms nothing is exposed.

## Links
Live site: https://NancyDeaux.github.io/ask-the-truck/
proxy-key: https://proxy-key-on5b.onrender.com/