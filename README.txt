O!Save Inventory API - Activity 1.3
1. Install Node.js LTS, MongoDB Community Server (start its Windows service), VS Code and Postman.
2. Extract the ZIP and open the osave-inventory folder in VS Code.
3. Open Terminal > New Terminal. Run npm install, then npm start.
4. Expect MongoDB connected and O!Save API running at http://localhost:5000.
5. In Postman, click Import and select OSave.postman_collection.json.
6. Send requests in collection order. Create product automatically saves its ID for later requests. Delete removes the sample record; Verify deletion should return 404.
7. Capture full desktop screenshots of server.js, models/Product.js, routes/productRoutes.js, running terminal and each Postman CRUD request with its response. Capture MongoDB Compass records before deleting if desired.
If MongoDB connection fails, ensure MongoDB service is running and .env URI is correct. If PowerShell blocks npm, select Command Prompt in VS Code terminal or use npm.cmd install and npm.cmd start.
This is a local educational inventory backend, not a production system. No login/authentication or frontend is implemented. Product data is illustrative.
