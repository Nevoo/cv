![cv](https://github.com/BartoszJarocki/cv/assets/1017620/79bdb9fc-0b20-4d2c-aafe-0526ad4a71d2)

# Minimalist CV [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FBartoszJarocki%2Fcv)

Simple web app that renders minimalist CV with print-friendly layout.

Built with Next.js and shadcn/ui, deployed on Vercel.

# Features

- Localized résumé data in [English](./src/data/resume-data.ts) and [German](./src/data/resume-data.de.ts)
- Built using Next.js, React, Typescript, Shadcn/ui, TailwindCss
- Auto generated Layout
- Responsive for different devices
- Optimized for Next.js and Vercel

# Getting Started Locally

1. Clone this repository to your local machine:

   ```bash
   git clone https://github.com/BartoszJarocki/cv.git
   ```

2. Move to the cloned directory

   ```bash
   cd cv
   ```

3. Install dependencies:

   ```bash
   yarn install
   ```

4. Start the local Server:

   ```bash
   yarn dev
   ```

# Recruiter PDFs

The header link and command menu download the [English CV](./public/Rouven-Luehrs-CV-EN.pdf)
or [German Lebenslauf](./public/Rouven-Luehrs-Lebenslauf-DE.pdf). For a direct link,
copy the header link address. Print in the menu prints the full website.

The PDFs are static files. After editing the résumé data, regenerate them locally
with Node.js 22.18+ and Python 3.12 in a virtual environment.

```sh
python3 -m pip install reportlab==4.4.9
npm run pdf
```

The script uses the professional profile, contacts, work descriptions, skills,
education and projects marked `client` or `personal`. Project `details` take
precedence over the card description. Review both pages of each PDF and commit
the updated files alongside the data. Serving the site requires no Python.

# Run with Docker

Build the container

```
docker compose build
```

Run the container

```
docker compose up -d
```

Stop the Container

```
docker compose down 
```

# License

[MIT](https://choosealicense.com/licenses/mit/)
