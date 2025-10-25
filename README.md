# 🎲 Random Number Generator

A simple yet powerful **Random Number Generator** built using **HTML**, **CSS**, and **JavaScript**.  
This web app allows users to define a minimum and maximum value, then generates a random number within that range at the click of a button.

---

## 🚀 Features
- User-defined minimum and maximum range.  
- Instant random number generation on button click.  
- Input validation for incorrect or empty fields.  
- Clean, centered UI for better usability.  
- Works seamlessly in any modern browser.

---

## 🧰 Technologies Used
- **HTML5** — for content and layout  
- **CSS3** — for styling and design  
- **JavaScript (Vanilla)** — for functionality and logic  

---

## 📁 Project Structure
```
├── random number generator.html
├── random number generator style.css
└── random number generator script.js
```

---

## 🧩 How It Works
1. Enter **Min** and **Max** values into the input fields.  
2. Click the **Roll** button.  
3. The program validates inputs and displays a random number between the given range.  
4. Handles invalid cases:
   - Non-numeric input → “Invalid input” message.  
   - Min ≥ Max → “Min must be less than max” message.

---

## 💡 Code Highlights

### JavaScript (`random number generator script.js`)
Handles random number logic and validation:
```js
const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
mylabel.textContent = randomNumber;
```

### CSS (`random number generator style.css`)
Creates a centered, user-friendly layout:
```css
#rollbutton {
    font-size: 3em;
    padding: 5px 25px;
    border-radius: 5px;
}
```

### HTML (`random number generator.html`)
Defines structure and UI:
```html
<label for="minInput">Min:</label>
<input type="number" id="minInput" value="1">
<label for="maxInput">Max:</label>
<input type="number" id="maxInput" value="6">
```

---

## 🖼️ Demo
Simply open the `random number generator.html` file in your browser to try it out.

---

## 🎯 Learning Objectives
- Understand **user input handling** and **DOM manipulation** in JavaScript.  
- Use **Math.random()** for generating pseudo-random values.  
- Implement **basic validation logic** for input data.  
- Build an intuitive UI using simple CSS styling.

---

## 🧑‍💻 Author
**Belal Mohamed Fathy Sayed Nasr**  
📧 [belalnasract@gmail.com](mailto:belalnasract@gmail.com)  
🌐 [GitHub Profile](https://github.com/Belal6205)
