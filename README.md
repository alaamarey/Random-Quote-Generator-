# 🔐 Random Code Generator

A simple yet powerful web application that generates random codes (or passwords) using **JavaScript**, **HTML**, and **CSS** ⚡  

This project helps users instantly create unique random strings with just one click — perfect for testing, password generation, or creative projects 🎲  

---

## ✨ Features

- ⚙️ Generates random codes of different lengths  
- 🔁 Instant code refresh with one click  
- 📋 Option to copy the generated code easily  
- 🎨 Clean, responsive, and simple design  

---

## 🧠 Technologies Used

| Technology | Purpose |
|-------------|----------|
| 💻 **HTML5** | Structure and layout of the web page |
| 🎨 **CSS3** | Styling and design |
| ⚡ **JavaScript (ES6)** | Logic for random code generation |

---




## 🚀 Live Demo

🔗 [View Website](https://random-quote-generator-five-pi.vercel.app/)  


## 🚀 How It Works

1. The user clicks the **"Generate"** button.  
2. JavaScript creates a random combination of characters (letters, numbers, symbols).  
3. The new code appears instantly on the screen.  

Example logic:
```js
function generateCode(length) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let code = '';
  for (let i = 0; i < length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}
```


📦 Installation & Usage

  1. *Clone the repository*
    git clone https://github.com/alaamarey/Random-Quote-Generator-.git

2. *Navigate to the folder*
   cd random-code-generator

 3. Open index.html in your browser — and start generating random codes










