# Technical Exam Preparation Guide

## Building a Simple Task Management Application

This guide will walk you through building a simple full-stack application using:

- **ASP.NET Core** (Backend API)
- **SQL Server** (Database)
- **Vue.js 3 with TypeScript** (Frontend)
- **Linq2DB** (ORM)
- **Tailwind CSS** (Styling)

---

## Project Overview

We'll build a **Task Management System** where users can:

- View a list of tasks
- Create new tasks
- Update existing tasks
- Delete tasks
- Mark tasks as complete/incomplete

---

## Prerequisites Checklist

Before starting, ensure you have:

- [ ] .NET SDK (8.0 or later) installed
- [ ] SQL Server installed and running (or SQL Server Express)
- [ ] Node.js (18+ or later) and npm installed
- [ ] Visual Studio Code or Visual Studio
- [ ] SQL Server Management Studio (SSMS) or Azure Data Studio (optional, for database management)

**Verify installations:**

```bash
dotnet --version
node --version
npm --version
```

---

## Part 1: Setting Up the Backend (ASP.NET Core + SQL Server + Linq2DB)

### Step 1.1: Create the ASP.NET Core Web API Project

1. Open your terminal/command prompt
2. Navigate to your project directory: `cd "/Users/tharakasenevirathne/Developments/2.My Projects/C#test"`
3. Create a new Web API project:
   ```bash
   dotnet new webapi -n TaskManagementAPI
   cd TaskManagementAPI
   ```
4. Verify the project was created successfully

### Step 1.2: Install Required NuGet Packages

Run these commands in the `TaskManagementAPI` directory:

```bash
dotnet add package LinqToDB
dotnet add package LinqToDB.SqlServer
dotnet add package Microsoft.Data.SqlClient
```

**What to learn:** Research what each package does and why we need them.

### Step 1.3: Set Up SQL Server Database

1. Open SQL Server Management Studio (SSMS) or use `sqlcmd`
2. Create a new database:
   ```sql
   CREATE DATABASE TaskManagementDB;
   GO
   ```
3. Create a Tasks table:

   ```sql
   USE TaskManagementDB;
   GO

   CREATE TABLE Tasks (
       Id INT PRIMARY KEY IDENTITY(1,1),
       Title NVARCHAR(200) NOT NULL,
       Description NVARCHAR(MAX),
       IsCompleted BIT NOT NULL DEFAULT 0,
       CreatedAt DATETIME2 NOT NULL DEFAULT GETDATE(),
       UpdatedAt DATETIME2 NOT NULL DEFAULT GETDATE()
   );
   GO
   ```

4. Insert some sample data:
   ```sql
   INSERT INTO Tasks (Title, Description, IsCompleted) VALUES
   ('Learn ASP.NET Core', 'Study the fundamentals of ASP.NET Core', 0),
   ('Build Vue.js App', 'Create a frontend with Vue 3 and TypeScript', 0),
   ('Practice Linq2DB', 'Understand how to use Linq2DB for data access', 0);
   GO
   ```

### Step 1.4: Configure Connection String

1. Open `appsettings.json` in your API project
2. Add a connection string:
   ```json
   {
     "ConnectionStrings": {
       "DefaultConnection": "Server=localhost;Database=TaskManagementDB;Integrated Security=true;TrustServerCertificate=true;"
     },
     "Logging": { ... },
     "AllowedHosts": "*"
   }
   ```
   **Note:** Adjust the connection string based on your SQL Server setup (you might need username/password instead of Integrated Security).

### Step 1.5: Create the Data Model

1. Create a `Models` folder in your project
2. Create a `Task.cs` file:
   ```csharp
   namespace TaskManagementAPI.Models
   {
       public class Task
       {
           public int Id { get; set; }
           public string Title { get; set; } = string.Empty;
           public string? Description { get; set; }
           public bool IsCompleted { get; set; }
           public DateTime CreatedAt { get; set; }
           public DateTime UpdatedAt { get; set; }
       }
   }
   ```

### Step 1.6: Set Up Linq2DB Data Context

1. Create a `Data` folder
2. Create `AppDataConnection.cs`:

   ```csharp
   using LinqToDB;
   using LinqToDB.Data;
   using LinqToDB.DataProvider.SqlServer;
   using TaskManagementAPI.Models;

   namespace TaskManagementAPI.Data
   {
       public class AppDataConnection : DataConnection
       {
           public AppDataConnection(IConfiguration configuration)
               : base(SqlServerTools.GetDataProvider(),
                      configuration.GetConnectionString("DefaultConnection"))
           {
           }

           public ITable<Task> Tasks => this.GetTable<Task>();
       }
   }
   ```

3. Register the connection in `Program.cs`:
   ```csharp
   builder.Services.AddScoped<AppDataConnection>();
   ```

### Step 1.7: Create the Controller

1. Create a `TasksController.cs` in the `Controllers` folder
2. Implement CRUD operations:
   - GET `/api/tasks` - Get all tasks
   - GET `/api/tasks/{id}` - Get a single task
   - POST `/api/tasks` - Create a new task
   - PUT `/api/tasks/{id}` - Update a task
   - DELETE `/api/tasks/{id}` - Delete a task

**Your task:** Write the controller methods using Linq2DB to query the database. Research Linq2DB syntax for:

- Selecting data: `db.Tasks.ToList()`
- Inserting: `db.Insert(task)`
- Updating: `db.Tasks.Where(...).Set(...).Update()`
- Deleting: `db.Tasks.Where(...).Delete()`

### Step 1.8: Enable CORS

In `Program.cs`, add CORS configuration to allow your Vue.js frontend to call the API:

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowVueApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

app.UseCors("AllowVueApp");
```

### Step 1.9: Test the API

1. Run the API: `dotnet run`
2. Test endpoints using:
   - Browser (for GET requests)
   - Postman or curl
   - Or wait until frontend is ready

---

## Part 2: Setting Up the Frontend (Vue.js 3 + TypeScript + Tailwind CSS)

### Step 2.1: Create Vue.js Project

1. Navigate back to the parent directory:
   ```bash
   cd ..
   ```
2. Create a new Vue.js project with TypeScript:
   ```bash
   npm create vue@latest TaskManagementFrontend
   ```
3. When prompted, select:
   - ✅ TypeScript
   - ✅ Router (optional, but good to learn)
   - ❌ Other options (you can add later)
4. Navigate into the project:
   ```bash
   cd TaskManagementFrontend
   npm install
   ```

### Step 2.2: Install Tailwind CSS

1. Install Tailwind CSS and its dependencies:
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```
2. Configure `tailwind.config.js`:
   ```javascript
   export default {
     content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
     theme: {
       extend: {},
     },
     plugins: [],
   };
   ```
3. Add Tailwind directives to `src/style.css`:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

### Step 2.3: Create API Service

1. Create `src/services/api.ts`:
   - Create a function to fetch tasks from your API
   - Create functions for create, update, delete operations
   - Use `fetch` or `axios` (install axios if you prefer: `npm install axios`)

**Your task:** Research how to make HTTP requests in TypeScript/Vue.js. Consider:

- Using `fetch()` API
- Error handling
- Type definitions for your Task model

### Step 2.4: Create Task Component

1. Create `src/components/TaskList.vue`:

   - Display a list of tasks
   - Show task title, description, and completion status
   - Add buttons for edit/delete actions
   - Style with Tailwind CSS classes

2. Create `src/components/TaskForm.vue`:
   - Form for creating/editing tasks
   - Input fields for title and description
   - Checkbox for completion status
   - Submit button
                   
**Your task:** Learn Vue 3 Composition API:

- `ref()` and `reactive()` for state
- `onMounted()` for lifecycle hooks
- `computed()` for derived state

### Step 2.5: Create the Main View

1. Update `src/App.vue` or create a new view:
   - Import your components
   - Set up state management for tasks
   - Handle loading states and errors
   - Use Tailwind for layout and styling

### Step 2.6: Run the Frontend

```bash
npm run dev
```

The app should start on `http://localhost:5173`

---

## Part 3: Integration and Testing

### Step 3.1: Connect Frontend to Backend

1. Ensure both servers are running:

   - Backend: `dotnet run` (usually on `http://localhost:5000` or `https://localhost:5001`)
   - Frontend: `npm run dev` (usually on `http://localhost:5173`)

2. Update your API service to use the correct backend URL

3. Test the full flow:
   - Create a task from the frontend
   - Verify it appears in the database
   - Update a task
   - Delete a task

### Step 3.2: Add Error Handling

- Handle API errors gracefully
- Show user-friendly error messages
- Validate form inputs

### Step 3.3: Polish the UI

- Use Tailwind CSS to make it look modern and clean
- Add loading indicators
- Add success/error notifications
- Make it responsive (mobile-friendly)

---

## Learning Resources

### ASP.NET Core

- Official docs: https://learn.microsoft.com/en-us/aspnet/core/
- Tutorial: Build a Web API

### Linq2DB

- GitHub: https://github.com/linq2db/linq2db
- Documentation: https://linq2db.github.io/

### Vue.js 3 + TypeScript

- Official docs: https://vuejs.org/
- TypeScript guide: https://vuejs.org/guide/typescript/overview.html

### Tailwind CSS

- Official docs: https://tailwindcss.com/docs
- Utility classes reference

### SQL Server

- Microsoft Learn: SQL Server basics

---

## Common Issues and Solutions

### Issue: Cannot connect to SQL Server

- Check if SQL Server is running
- Verify connection string
- Check firewall settings
- Try using `Server=localhost\\SQLEXPRESS` if using Express edition

### Issue: CORS errors

- Verify CORS is configured in `Program.cs`
- Check that frontend URL matches the CORS policy

### Issue: TypeScript errors

- Ensure types are properly defined
- Check `tsconfig.json` configuration

---

## Next Steps After Completing This Project

1. **Add Authentication** - Learn about JWT tokens and secure APIs
2. **Add Validation** - Validate inputs on both frontend and backend
3. **Add Pagination** - For large lists of tasks
4. **Add Filtering/Sorting** - Allow users to filter by completion status
5. **Add Unit Tests** - Learn testing frameworks
6. **Deploy** - Learn about deployment (Azure, AWS, etc.)

---

## Tips for Success

1. **Don't rush** - Take time to understand each concept
2. **Read documentation** - Each technology has excellent docs
3. **Experiment** - Try changing things and see what happens
4. **Debug** - Use browser DevTools and Visual Studio debugger
5. **Ask questions** - If stuck, research or ask for help
6. **Practice** - Build variations of this project

---

## Project Structure (Final)

```
C#test/
├── TaskManagementAPI/          # Backend
│   ├── Controllers/
│   │   └── TasksController.cs
│   ├── Data/
│   │   └── AppDataConnection.cs
│   ├── Models/
│   │   └── Task.cs
│   ├── Program.cs
│   └── appsettings.json
│
└── TaskManagementFrontend/      # Frontend
    ├── src/
    │   ├── components/
    │   │   ├── TaskList.vue
    │   │   └── TaskForm.vue
    │   ├── services/
    │   │   └── api.ts
    │   ├── App.vue
    │   └── main.ts
    └── package.json
```

---

Good luck with your preparation! Take it one step at a time, and don't hesitate to experiment and learn.
