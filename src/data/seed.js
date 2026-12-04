// Must match the assignee name used in seed tasks so the Employee portal shows tasks
export const ME = 'Raja D';

// Demo accounts (frontend only, no backend)
export const accounts = [
  { email: 'admin@trackify.com', password: 'admin123', role: 'Super Admin', name: 'Raja Dharshini' },
  { email: 'employee@trackify.com', password: 'emp123', role: 'Employee', name: 'Raja Dharshini' },
];

export const seedProjects = [
  {id:1,name:'HR Management System',client:'Apex Solutions',owner:'Priya S',status:'In Progress',progress:72,due:'2026-12-12',budget:'₹1,20,000'},
  {id:2,name:'E-Commerce Website',client:'Nova Retail',owner:'Arun K',status:'In Progress',progress:48,due:'2026-12-20',budget:'₹85,000'},
  {id:3,name:'Student Portal',client:'Bright Academy',owner:'Meena R',status:'Completed',progress:100,due:'2026-11-18',budget:'₹65,000'},
  {id:4,name:'Mobile App UI',client:'Orbit Tech',owner:'Raja D',status:'Planning',progress:12,due:'2027-01-05',budget:'₹95,000'},
];
export const seedTasks = [
  {id:1,title:'Design dashboard overview',project:'HR Management System',assignee:'Raja D',priority:'High',status:'In Progress',due:'2026-11-28',progress:65},
  {id:2,title:'Create enquiry form',project:'E-Commerce Website',assignee:'Priya S',priority:'Medium',status:'To Do',due:'2026-11-29',progress:0},
  {id:3,title:'Review API integration screens',project:'Student Portal',assignee:'Arun K',priority:'Low',status:'Completed',due:'2026-11-24',progress:100},
  {id:4,title:'Prepare project presentation',project:'Mobile App UI',assignee:'Raja D',priority:'High',status:'Review',due:'2026-12-02',progress:85},
];
export const seedEnquiries = [
  {id:1,company:'Bluewave Technologies',contact:'Karthik M',email:'karthik@bluewave.example',source:'Website',status:'New',owner:'Raja D',date:'2026-11-24'},
  {id:2,company:'Greenfield Academy',contact:'Anitha P',email:'anitha@greenfield.example',source:'Referral',status:'Follow-up',owner:'Priya S',date:'2026-11-22'},
  {id:3,company:'Vertex Stores',contact:'Sanjay R',email:'sanjay@vertex.example',source:'LinkedIn',status:'Qualified',owner:'Arun K',date:'2026-11-20'},
];
export const seedUsers = [
  {id:1,name:'Raja Dharshini',email:'raja@example.com',role:'Employee',department:'Development',status:'Active'},
  {id:2,name:'Priya S',email:'priya@example.com',role:'Project Manager',department:'Operations',status:'Active'},
  {id:3,name:'Arun K',email:'arun@example.com',role:'Employee',department:'Development',status:'Active'},
  {id:4,name:'Meena R',email:'meena@example.com',role:'Employee',department:'Design',status:'Inactive'},
];

export const emptyProject = {name:'',client:'',owner:ME,status:'Planning',progress:0,due:'2026-12-15',budget:'₹50,000'};
export const emptyTask = {title:'',project:'',assignee:ME,priority:'Medium',status:'To Do',due:'2026-12-01',progress:0};
export const emptyEnquiry = {company:'',contact:'',email:'',source:'Website',status:'New',owner:ME,date:new Date().toISOString().slice(0,10)};
export const emptyUser = {name:'',email:'',role:'Employee',department:'Development',status:'Active',password:''};
