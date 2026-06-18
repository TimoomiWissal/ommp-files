# OMMP – Secure File Upload

An Angular 17 web application developed during an internship at the **Office de la Marine Marchande et des Ports (OMMP)**.

The app allows authenticated employees to upload files securely. Each user account is restricted to a single file type, enforced by double validation (client-side extension check + MIME type check).

---

## Features

- **5 user accounts**, each locked to one file type (PDF, JPG, TXT, PNG, DOCX)
- **Secure login** with role-based access control
- **Double file validation**: extension + MIME type checked on selection and again on upload
- **Drag & Drop** upload zone
- **Upload log** with traceability (who uploaded what, and when)
- **Purple-themed UI** matching the original design

---

## Demo Accounts

| Username    | Password    | Allowed Type |
|-------------|-------------|--------------|
| `user_pdf`  | `pass_pdf`  | `.pdf`       |
| `user_jpg`  | `pass_jpg`  | `.jpg`       |
| `user_txt`  | `pass_txt`  | `.txt`       |
| `user_png`  | `pass_png`  | `.png`       |
| `user_docx` | `pass_docx` | `.docx`      |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Angular CLI](https://angular.io/cli) v17+

```bash
npm install -g @angular/cli
```

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/ommp-secure-upload.git
cd ommp-secure-upload

# 2. Install dependencies
npm install

# 3. Start the development server
ng serve
```

Open your browser at **http://localhost:4200**

### Build for Production

```bash
ng build --configuration production
```

Output will be in the `dist/` folder.

---

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── login/          # Login page
│   │   └── upload/         # Upload page + log
│   ├── guards/
│   │   └── auth.guard.ts   # Route protection
│   ├── models/
│   │   └── user.model.ts   # User & UploadRecord types
│   ├── services/
│   │   ├── auth.service.ts    # Login / logout
│   │   └── upload.service.ts  # File validation & logging
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── index.html
├── main.ts
└── styles.scss
```

---

## Technologies Used

- **Angular 17** (standalone components, signals)
- **TypeScript**
- **SCSS**
- **Angular Router** with `CanActivate` guard

---

## Author

**Mlle. TIMOUMI Wissal**  
Internship supervised by **Mr. NECHI Zakaria**  
OMMP – Direction des Systèmes d'Information
