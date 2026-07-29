const employees = [
  {
    id: 1,
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Build Login Page",
        description: "Create a responsive login page using React and Tailwind CSS.",
        taskDate: "2026-07-22",
        category: "Frontend",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Fix Navbar",
        description: "Resolve navbar alignment issues on mobile devices.",
        taskDate: "2026-07-20",
        category: "UI",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "API Integration",
        description: "Connect login page with backend authentication API.",
        taskDate: "2026-07-18",
        category: "Backend",
      },
    ],
  },

  {
    id: 2,
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Design Dashboard",
        description: "Develop the admin dashboard layout.",
        taskDate: "2026-07-22",
        category: "Frontend",
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        title: "Employee Card",
        description: "Create reusable employee card component.",
        taskDate: "2026-07-23",
        category: "React",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Bug Fixes",
        description: "Resolve responsive design bugs.",
        taskDate: "2026-07-19",
        category: "UI",
      },
    ],
  },

  {
    id: 3,
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "MongoDB Setup",
        description: "Configure MongoDB connection.",
        taskDate: "2026-07-22",
        category: "Database",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Create API",
        description: "Develop CRUD APIs using Express.",
        taskDate: "2026-07-18",
        category: "Backend",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "JWT Authentication",
        description: "Implement JWT-based authentication.",
        taskDate: "2026-07-17",
        category: "Security",
      },
    ],
  },

  {
    id: 4,
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Profile Page",
        description: "Develop employee profile page.",
        taskDate: "2026-07-22",
        category: "Frontend",
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        title: "Dark Mode",
        description: "Add dark mode support.",
        taskDate: "2026-07-24",
        category: "UI",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Footer Component",
        description: "Create reusable footer component.",
        taskDate: "2026-07-19",
        category: "React",
      },
    ],
  },

  {
    id: 5,
    email: "employee5@example.com",
    password: "123",
    tasks: [
      { 
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Testing",
        description: "Perform unit testing for dashboard.",
        taskDate: "2026-07-22",
        category: "Testing",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Deploy App",
        description: "Deploy application on Vercel.",
        taskDate: "2026-07-20",
        category: "Deployment",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Optimize Performance",
        description: "Reduce bundle size and improve performance.",
        taskDate: "2026-07-18",
        category: "Optimization",
      },
    ],
  },
];
const admin =[{
    "id":1,
    "email":"admin@example.com",
    "password":"123"
}];


export  const setLocalStorage=()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}
export  const getLocalStorage=()=>{
// const item = localStorage.getItem('employees')
// console.log(JSON.parse(item));
const admin =JSON.parse(localStorage.getItem('admin'));
const employees =JSON.parse(localStorage.getItem('employees'));
return {employees,admin};
}