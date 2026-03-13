import os, sys
from http.server import HTTPServer, SimpleHTTPRequestHandler

port = int(os.environ.get('PORT', 3000))
server = HTTPServer(('', port), SimpleHTTPRequestHandler)
print(f'Serving on http://localhost:{port}', flush=True)
server.serve_forever()
