# Medical App Setup Instructions (No Prisma)

## Database Setup (Supabase)

1.  **Create a Supabase Project**:
    - Go to [Supabase](https://supabase.com/) and sign in.
    - Create a new project.
    - Note down your database password.

2.  **Get Connection String**:
    - In your Supabase project dashboard, go to **Settings** > **Database**.
    - Under **Connection String**, select **URI**.
    - Copy the connection string. It will look like:
      `postgresql://postgres:[YOUR-PASSWORD]@db.xxxx.supabase.co:5432/postgres`

3.  **Configure Environment Variables**:
    - Create a file named `.env` in the root of the `medical-app` folder (where `package.json` is).
    - Add the following line, replacing the placeholder with your actual connection string:
      ```env
      DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.xxxx.supabase.co:5432/postgres"
      ```

4.  **Create Tables**:
    - Open the `SQL Editor` in your Supabase dashboard.
    - Copy the contents of `postgresql/schema.sql`.
    - Paste it into the Supabase SQL Editor and click **Run**.
    - This will create the necessary tables: `units_of_measure`, `test_categories`, and `medical_tests`.

## Application Setup

1.  **Install Dependencies** (if not already done):
    ```bash
    npm install
    ```

## Running the App

1.  Start the development server:

    ```bash
    npm run dev
    ```

2.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Editing the Application

- **Pages**: Located in `app/unitsofmeasure`, `app/testcategories`, and `app/medicaltests`.
- **Database**: The app connects directly using `pg` (node-postgres). Configuration is in `lib/db.ts`.
- **Server Actions**: Backend logic for CRUD operations is in `actions.ts` files inside each page folder. They use raw SQL queries via the `query` function from `lib/db.ts`.
