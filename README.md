# SQL Inventory Tracker Pro

A real-time inventory management web app powered by Firebase Authentication, Cloud Firestore, and an interactive SQL Query Console.

## Setup Steps:
1. **Authentication:** Go to Firebase Console -> `inventory-tracker-sql` -> **Authentication > Sign-in method** and enable **Google**.
2. **Firestore Database:** Create a Firestore Database and set the following **Rules**:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/inventory/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```
3. **GitHub Pages Hosting:** Upload `index.html` to your GitHub repository, enable GitHub Pages on the `main` branch, and add your live GitHub Pages domain to **Firebase Console -> Authentication -> Settings -> Authorized domains**.
