# BeraTech

Built with Agent Bera on BERAHOST from the prompt:

> BeraTech — a large company website for BeraTech, a software company in Nairobi that sells software products, led by its management team. The site has a bold hero section with the company name and tagline, an about section, a software products section, a team section showing the management team, and a contact section naming the lead developer, Bruce Bera, with phone 0116 763755. All data is stored in the app's built-in database: (1) Users — full name, email, password. Visitors register through the register form and log in through the login form; include a login endpoint that checks an email and password against the registered users and returns the user without the password, or an error. Users can be registered (created), listed, viewed, updated and deleted. (2) Products — the software for sale: name, description, price in KSh, category, with full create, list, view, update and delete. (3) Team members — name, role, short bio, with full create, list, view, update and delete, shown as cards in the team section. (4) Enquiries — name, email, message from the contact form; they can be created and listed. Design: a modern corporate website, deep blue and white with a bright accent colour, sticky navigation, hero with headline and call-to-action buttons, product cards with prices, team cards, clean register and login forms, and a footer. Fully responsive so it looks great on a phone.

## API

- `GET /api/health`
- `GET /api/users`
- `POST /api/users`
- `GET /api/users/1`
- `PUT /api/users/1`
- `DELETE /api/users/1`
- `POST /api/login`
- `GET /api/products`
- `POST /api/products`
- `GET /api/products/1`
- `PUT /api/products/1`
- `DELETE /api/products/1`
- `GET /api/enquiries`
- `POST /api/enquiries`

## Run

```
npm install
npm start
```

The server listens on `process.env.PORT`. Data is stored in Postgres when DATABASE_URL is set, otherwise in memory (resetting on restart).
