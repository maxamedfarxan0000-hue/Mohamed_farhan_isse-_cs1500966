let currentPage = "HOME";

// BODY STYLES
document.body.style.margin = "0";
document.body.style.fontFamily = "Segoe UI, Arial, sans-serif";
document.body.style.background = "#00e5ffff";

//  HEADER 
const header = document.createElement("div");
header.style.cssText = `
background:#cdf;
color:red;
padding:22px;
text-align:center;
font-size:26px;
font-weight:700;
`;
header.textContent = "Dynamic JavaScript Website";
document.body.appendChild(header);

// ===== MENU BUTTON =====
const menuBtn = document.createElement("div");
menuBtn.textContent = "☰ MENU";
menuBtn.style.cssText = `
cursor:pointer;
padding:12px 20px;
background:#259;
color:white;
font-size:18px;
`;
document.body.appendChild(menuBtn);

// ===== SIDEBAR =====
const sidebar = document.createElement("div");
sidebar.style.cssText = `
position:fixed;
top:0;
left:-240px;
width:220px;
height:100%;
background:#259;
padding-top:70px;
transition:0.3s;
`;
document.body.appendChild(sidebar);

// ===== NAVBAR =====
const nav = document.createElement("div");
nav.style.cssText = `
background:navyblue;
padding:15px;
text-align:center;
`;
document.body.appendChild(nav);

// ===== PAGES =====
const pages = ["HOME", "COURSES", "ABOUT", "CONTACT"];
const navButtons = {};
const sideButtons = {};

pages.forEach(p => {
    // Navbar buttons
    const navBtn = document.createElement("button");
    navBtn.textContent = p;
    navBtn.style.cssText = `
    margin:6px;
    padding:10px 18px;
    background:#cdf;
    border:none;
    border-radius:6px;
    cursor:pointer;
    font-weight:600;
    `;
    nav.appendChild(navBtn);
    navButtons[p] = navBtn;

    // Sidebar buttons
    const sideBtn = document.createElement("div");
    sideBtn.textContent = p;
    sideBtn.style.cssText = `
    padding:14px;
    color:green
    cursor:pointer;
    `;
    sidebar.appendChild(sideBtn);
    sideButtons[p] = sideBtn;
});

// ===== ACTION BAR =====
const actionBar = document.createElement("div");
actionBar.style.cssText = `
background:yellow;
padding:12px;
text-align:center;
`;

const insertBtn = document.createElement("button");
insertBtn.textContent = "INSERT";
const replaceBtn = document.createElement("button");
replaceBtn.textContent = "REPLACE";
const removeBtn = document.createElement("button");
removeBtn.textContent = "REMOVE";

[insertBtn, replaceBtn, removeBtn].forEach(b => {
    b.style.cssText = `
    margin:6px;
    padding:8px 16px;
    background:#cdf;
    border:none;
    border-radius:6px;
    color:red;
    font-weight:600;
    cursor:pointer;
    `;
    actionBar.appendChild(b);
});

document.body.appendChild(actionBar);

// ===== MAIN CONTENT =====
const main = document.createElement("div");
main.style.cssText = `
padding:25px;
min-height:300px;
max-width:900px;
margin:20px auto;
background:yellow;
border-radius:10px;
`;
document.body.appendChild(main);

// ===== FOOTER =====
const footer = document.createElement("div");
footer.style.cssText = `
background:#259;
color:white;
text-align:center;
padding:14px;
`;
footer.textContent = "MOHAMEDFARHAN@gmail.Com";
document.body.appendChild(footer);

// ===== MENU TOGGLE =====
menuBtn.onclick = () => {
    sidebar.style.left = sidebar.style.left === "0px" ? "-240px" : "0px";
};

// ===== EXAMPLES DATA CUSUB =====
const examplesMap = {
    7: [
        { title: "Object Literal", code: `const student = { name: "Mohamed", age: 22, university: "Jazeera University", skills: ["JavaScript", "HTML", "CSS"] }; console.log(student);` },
        { title: "Constructor Function", code: `function Car(brand, year) { this.brand = brand; this.year = year; } const car1 = new Car("Toyota", 2020); console.log(car1);` },
        { title: "ES6 Class", code: `class Person { constructor(name, nationality) { this.name = name; this.nationality = nationality; } greet() { return \`Hello, I am \${this.name} from \${this.nationality}\`; } } const p1 = new Person("Farhan", "Somalia"); console.log(p1.greet());` },
        { title: "Accessing & Modifying", code: `student.age = 23; student.phone = "252-61-0000000"; console.log(student);` },
        { title: "JSON Operations", code: `const jsonStr = JSON.stringify(student); const parsedObj = JSON.parse(jsonStr); console.log("JSON String:", jsonStr); console.log("Parsed Object:", parsedObj);` }
    ],
    8: [
        { title: "Create & Style Element", code: `const para = document.createElement("p"); para.id="content"; para.textContent="Hello DOM!"; document.body.appendChild(para); para.style.background="blue"; para.style.color="white"; console.log(para);` },
        { title: "querySelector & querySelectorAll", code: `const firstP = document.querySelector("p"); firstP.textContent += " (selected)"; document.querySelectorAll("p").forEach((el,i)=>el.textContent+=\` [index \${i}]\`);` },
        { title: "Change Attributes", code: `para.setAttribute("data-info","example"); console.log(para.getAttribute("data-info"));` },
        { title: "Add & Remove Elements", code: `const newDiv = document.createElement("div"); newDiv.textContent="Newly created div"; document.body.appendChild(newDiv); setTimeout(()=>{ newDiv.remove(); },2000);` },
        { title: "DOM Selection & Logging", code: `console.log("All paragraphs:", document.querySelectorAll("p")); console.log("Element by ID:", document.getElementById("content"));` }
    ],
    9: [
        { title: "Mouse Events", code: `const box = document.createElement("div"); box.textContent="Click or hover me"; box.style.cssText="width:200px;height:80px;background:#eee;display:grid;place-items:center;cursor:pointer;"; document.body.appendChild(box); box.addEventListener("click",()=>box.textContent="Clicked!"); box.addEventListener("dblclick",()=>box.textContent="Double clicked!"); box.addEventListener("mouseover",()=>box.style.background="#c6f6d5"); box.addEventListener("mouseout",()=>box.style.background="#eee");` },
        { title: "Keyboard Events", code: `document.addEventListener("keydown",e=>console.log("keydown:",e.key)); document.addEventListener("keyup",e=>console.log("keyup:",e.key));` },
        { title: "Focus & Blur Events", code: `const inputA=document.createElement("input"); inputA.placeholder="Focus me"; document.body.appendChild(inputA); inputA.addEventListener("focus",()=>inputA.style.border="2px solid blue"); inputA.addEventListener("blur",()=>inputA.style.border="1px solid gray");` },
        { title: "Input & Change Events", code: `const inputB=document.createElement("input"); inputB.placeholder="Type something"; document.body.appendChild(inputB); inputB.addEventListener("input",e=>console.log("Input:",e.target.value)); inputB.addEventListener("change",e=>console.log("Change:",e.target.value));` },
        { title: "Event Delegation & Window Events", code: `const listContainer=document.createElement("div"); document.body.appendChild(listContainer); for(let i=1;i<=5;i++){const btn=document.createElement("button"); btn.textContent=\`Item \${i}\`; btn.dataset.id=i; listContainer.appendChild(btn);} listContainer.addEventListener("click",e=>{ if(e.target.tagName==="BUTTON"){ console.log("Delegated click:",e.target.dataset.id); } }); window.addEventListener("resize",()=>console.log("Resized:",window.innerWidth)); document.addEventListener("DOMContentLoaded",()=>console.log("DOM fully loaded"));` }
    ]
};


// ===== FUNCTIONS =====
function createExamplePanel(example){
    const panel = document.createElement('div');
    panel.style = "margin-top:12px;padding:12px;border:1px solid #ddd;border-radius:8px;background:#fafafa;";
    const title = document.createElement('h3'); title.textContent = example.title;
    const pre = document.createElement('pre'); pre.textContent = example.code; pre.style="background:#111;color:#bfe7ff;padding:6px;border-radius:4px;overflow:auto;";
    const runBtn = document.createElement('button'); runBtn.textContent="Run"; runBtn.style="margin-top:6px;padding:6px 12px;background:#2563eb;color:white;border:none;border-radius:4px;cursor:pointer;";
    const output = document.createElement('pre'); output.style="margin-top:6px;background:#111;color:#bfe7ff;padding:6px;border-radius:4px;min-height:30px;white-space:pre-wrap;";
    
    runBtn.onclick = ()=>{
        output.textContent="";
        const c={log:(...args)=>{output.textContent+=args.map(a=>typeof a==='object'?JSON.stringify(a):a).join(' ')+'\n';}};
        try{ new Function('console',example.code)(c);}catch(err){output.textContent='Error:'+err;}
    };
    
    panel.append(title,pre,runBtn,output);
    main.appendChild(panel);
}

// ===== PAGE LOAD FUNCTIONS =====
function loadHome(){
    currentPage="HOME";
    main.innerHTML="<h2>Home</h2><p>Welcome to my JS project homepage.</p>";
}

function loadCourses(){
    currentPage="COURSES";
    main.innerHTML="";
    const container = document.createElement("div");
    container.style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:12px;";
    [7,8,9].forEach(ch=>{
        const btn=document.createElement("button");
        btn.textContent = `Chapter ${ch}`;
        btn.style="padding:8px 12px;border-radius:6px;background:#1d4ed8;color:white;border:none;cursor:pointer;";
        btn.onclick=()=>{
            main.innerHTML="";
            examplesMap[ch].forEach(ex=>createExamplePanel(ex));
        };
        container.appendChild(btn);
    });
    main.appendChild(container);
}

function loadAbout(){
    currentPage = "ABOUT";

    main.innerHTML = `
        <h2 style="text-align:center; margin-bottom:16px;">ABOUT ME</h2>
        <h3 style="text-align:center; margin-bottom:16px;">MY BICTURE</h3>
        <div style="display:flex; flex-direction:column; align-items:center; gap:12px;">
            <img src="images.jpg" alt="My Photo"
                 style="width:180px; height:180px; object-fit:cover; border-radius:50%; border:4px solid #2563eb; transition: transform 0.3s, box-shadow 0.3s;">
            <p><strong>Name:</strong> MOHAMED FARHAN ISSE</p>
            <p><strong>ID:</strong> CS-1500966</p>
            <p><strong>Phone:</strong> +252 612 341900</p>
            <p><strong>Email:</strong> <a href="mailto:MOHAMEDFARHAN@gmail.com" style="color:#2563eb; text-decoration:none;">MOHAMEDFARHAN@gmail.com</a></p>
            <p><strong>University:</strong> Jazeera University</p>
            <p><strong>Class:</strong> CS & IT, Room 402</p>
            <p><strong>Skills:</strong> HTML, ENGLISH, CSS, JavaScript, ADOBE PHOTOSHOP, ADOBE ILLUSTRATOR</p>
            <p><strong>References:</strong> 
                <a href="" target="_blank" style="color:#2563eb; text-decoration:none;">W3Schools</a> | 
                <a href="https://solarlinkgroup.com" target="_blank" style="color:#2563eb; text-decoration:none;">solar</a>
            </p>
        </div>
    `;

    // Hover effect on image
    const img = main.querySelector('img');
    img.onmouseover = () => {
        img.style.transform = "scale(1.1)";
        img.style.boxShadow = "0 8px 20px rgba(25, 200, 182, 0.3)";
    };
    img.onmouseout = () => {
        img.style.transform = "scale(1)";
        img.style.boxShadow = "none";
    };
}


function loadContact(){
    currentPage="CONTACT";
    main.innerHTML="";
    const form=document.createElement("form"); form.style="display:flex;flex-direction:column;gap:8px;";
    const name=document.createElement("input"); name.placeholder="Name";
    const email=document.createElement("input"); email.type="email"; email.placeholder="Email";
    const msg=document.createElement("textarea"); msg.placeholder="Message";
    const info=document.createElement("p"); info.style.color="red";
    const submit=document.createElement("button"); submit.textContent="Submit"; submit.style="padding:8px;background:#2563eb;color:white;border:none;";
    
    form.onsubmit=e=>{
        e.preventDefault();
        if(!name.value || !email.value || !msg.value){ 
            info.style.color="red"; info.textContent="Fill all fields!"; 
            return;
        }
        info.style.color="green";
        info.textContent=`Submitted: Name=${name.value}, Email=${email.value}, Message=${msg.value}`;
        form.reset();
    };
    
    [name,email,msg,submit,info].forEach(el=>form.appendChild(el));
    main.appendChild(form);
}

// ===== LOAD PAGE =====
function loadPage(p){
    sidebar.style.left="-240px";
    if(p==="HOME") loadHome();
    if(p==="COURSES") loadCourses();
    if(p==="ABOUT") loadAbout();
    if(p==="CONTACT") loadContact();
}

pages.forEach(p=>{
    navButtons[p].onclick=()=>loadPage(p);
    sideButtons[p].onclick=()=>loadPage(p);
});

// ===== INSERT / REPLACE / REMOVE =====
insertBtn.onclick=()=>{
    if(currentPage==="HOME") main.innerHTML+="<p>Inserted content</p>";
    if(currentPage==="COURSES") main.innerHTML+="<p>Inserted Example Info</p>";
    if(currentPage==="ABOUT") main.innerHTML+="<p>Extra About Info</p>";
};

replaceBtn.onclick=()=>{
    if(currentPage==="HOME") loadHome();
    if(currentPage==="COURSES") loadCourses();
    if(currentPage==="ABOUT") loadAbout();
};

removeBtn.onclick=()=>{
    main.innerHTML="";
};

// ===== INITIAL LOAD =====
loadHome();
